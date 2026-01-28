import http from '@/plugins/axios'
import { useLoadingStore } from '@/stores/loading'
import { useChapterStore } from '@/stores/chapter'
import { usePlayerStore } from '@/stores/player'

export async function loadChapters(): Promise<void> {
  const chapterStore = useChapterStore()

  if (chapterStore.chapters.length > 0) {
    return
  }

  const loadingStore = useLoadingStore()
  const playerStore = usePlayerStore()

  try {
    loadingStore.setAppIsLoading(true)
    const chaptersResponse = await http.get('/api/chapters', {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    chapterStore.setChapters(chaptersResponse.data)
  } catch (error: unknown) {
    throw error
  } finally {
    loadingStore.setAppIsLoading(false)
  }
}
