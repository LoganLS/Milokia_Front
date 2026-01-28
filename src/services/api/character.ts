import http from '@/plugins/axios'
import { useLoadingStore } from '@/stores/loading'
import { useCharacterStore } from '@/stores/character'
import { usePlayerStore } from '@/stores/player'

export async function loadCharacters(): Promise<void> {
  const characterStore = useCharacterStore()

  if (characterStore.characters.length > 0) {
    return
  }

  const loadingStore = useLoadingStore()
  const playerStore = usePlayerStore()

  try {
    loadingStore.setAppIsLoading(true)
    const charactersResponse = await http.get('/api/characters', {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    characterStore.setCharacters(charactersResponse.data)
  } catch (error: unknown) {
    throw error
  } finally {
    loadingStore.setAppIsLoading(false)
  }
}
