import { embedImage, embedTexts, loadModel } from '../search/clip'
import { cosineSimilarity } from '../search/math'
import type { AppDispatch, RootState } from './index'
import { addEmbeddings, searchDone, searchFailed, searchStage, searchStarted, setProgress } from './searchSlice'

// Поиск по картинке среди карточек ТЕКУЩЕЙ страницы пагинации.
// Не createAsyncThunk: File нельзя класть в action Redux (он не сериализуется).
export const searchByImage = (file: File) => async (dispatch: AppDispatch, getState: () => RootState) => {
  dispatch(searchStarted(URL.createObjectURL(file)))
  try {
    const tiles = getState().periods.tiles.filter((t) => t.description_en)
    if (tiles.length === 0) throw new Error('У карточек страницы нет описания на английском')

    await loadModel((percent) => dispatch(setProgress(percent)))
    dispatch(searchStage('searching'))

    // тексты считаем только в первый раз, дальше берём из кэша в Redux
    const missing = tiles.filter((t) => !getState().search.embeddings[t.id])
    if (missing.length > 0) {
      const vectors = await embedTexts(missing.map((t) => t.description_en as string))
      dispatch(addEmbeddings(Object.fromEntries(missing.map((t, i) => [t.id, vectors[i]]))))
    }

    // картинку запроса считаем каждый раз
    const imageVector = await embedImage(file)
    const cache = getState().search.embeddings
    const scores: Record<number, number> = {}
    for (const t of tiles) scores[t.id] = cosineSimilarity(imageVector, cache[t.id])
    dispatch(searchDone(scores))
  } catch (e) {
    dispatch(searchFailed(e instanceof Error ? e.message : String(e)))
  }
}
