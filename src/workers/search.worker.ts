import {
  env,
  AutoTokenizer,
  AutoProcessor,
  SiglipTextModel,
  SiglipVisionModel,
  RawImage,
} from '@huggingface/transformers'

// Модель скачивается один раз с huggingface.co и кэшируется в браузере (Cache Storage)
env.allowLocalModels = false
env.allowRemoteModels = true

const MODEL_ID = 'Xenova/siglip-base-patch16-224'

// Загружается один раз и хранится в памяти воркера
class SiglipService {
  static tokenizer: any = null
  static processor: any = null
  static textModel: any = null
  static visionModel: any = null

  static async init(progress_callback?: (data: any) => void) {
    if (this.tokenizer) return
    const options = { device: 'wasm', dtype: 'q8' } as const
    this.tokenizer = await AutoTokenizer.from_pretrained(MODEL_ID, { progress_callback })
    this.processor = await AutoProcessor.from_pretrained(MODEL_ID, { progress_callback })
    this.textModel = await SiglipTextModel.from_pretrained(MODEL_ID, { ...options, progress_callback })
    this.visionModel = await SiglipVisionModel.from_pretrained(MODEL_ID, { ...options, progress_callback })
  }
}

self.addEventListener('message', async (event: MessageEvent) => {
  const { type, id, data } = event.data
  try {
    if (type === 'init') {
      await SiglipService.init((msg) => self.postMessage({ type: 'progress', data: msg }))
      self.postMessage({ type: 'done', id, data: null })
    }

    // эмбеддинги текстов (английские описания карточек)
    if (type === 'texts') {
      const inputs = await SiglipService.tokenizer(data as string[], {
        padding: 'max_length',
        truncation: true,
      })
      const { pooler_output } = await SiglipService.textModel(inputs)
      const dim = pooler_output.dims[1]
      const vectors: number[][] = []
      for (let i = 0; i < (data as string[]).length; i++) {
        vectors.push(Array.from(pooler_output.data.slice(i * dim, (i + 1) * dim) as Float32Array))
      }
      self.postMessage({ type: 'done', id, data: vectors })
    }

    // эмбеддинг картинки из запроса – считается каждый раз
    if (type === 'image') {
      const url = URL.createObjectURL(data as File)
      const image = await RawImage.read(url)
      const inputs = await SiglipService.processor(image)
      const { pooler_output } = await SiglipService.visionModel(inputs)
      URL.revokeObjectURL(url)
      self.postMessage({ type: 'done', id, data: Array.from(pooler_output.data as Float32Array) })
    }
  } catch (e) {
    self.postMessage({ type: 'error', id, data: String(e) })
  }
})
