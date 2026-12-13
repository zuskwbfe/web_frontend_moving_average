// Обёртка над воркером с моделью SigLIP: методы возвращают промисы
let worker: Worker | null = null
let nextId = 1
let onProgress: ((percent: number) => void) | null = null
const pending = new Map<number, { resolve: (v: any) => void; reject: (e: Error) => void }>()

function getWorker(): Worker {
  if (!worker) {
    worker = new Worker(new URL('../workers/search.worker.ts', import.meta.url), { type: 'module' })
    worker.onmessage = (e: MessageEvent) => {
      const { type, id, data } = e.data
      if (type === 'progress') {
        if (data.status === 'progress') onProgress?.(data.progress)
        return
      }
      const task = pending.get(id)
      if (!task) return
      pending.delete(id)
      if (type === 'error') task.reject(new Error(data))
      else task.resolve(data)
    }
  }
  return worker
}

function call<T>(type: string, data?: unknown): Promise<T> {
  const id = nextId++
  return new Promise<T>((resolve, reject) => {
    pending.set(id, { resolve, reject })
    getWorker().postMessage({ type, id, data })
  })
}

export function loadModel(progress: (percent: number) => void): Promise<void> {
  onProgress = progress
  return call<void>('init')
}

export const embedTexts = (texts: string[]) => call<number[][]>('texts', texts)
export const embedImage = (file: File) => call<number[]>('image', file)
