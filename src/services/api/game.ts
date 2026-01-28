import http from '@/plugins/axios'
import { useLoadingStore } from '@/stores/loading'
import { usePlayerStore } from '@/stores/player'
import { useGameStore } from '@/stores/game'

export async function loadGame(): Promise<void> {
  const gameStore = useGameStore()
  const loadingStore = useLoadingStore()
  const playerStore = usePlayerStore()

  try {
    loadingStore.setAppIsLoading(true)
    const gameResponse = await http.get('/api/game', {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    gameStore.setGame(gameResponse.data)
  } catch (error: unknown) {
    throw error
  } finally {
    loadingStore.setAppIsLoading(false)
  }
}

export async function deplacementToAnotherDecor(decorId: number): Promise<void> {
  const gameStore = useGameStore()
  const playerStore = usePlayerStore()

  try {
    gameStore.setIsLoadingAction(true)
    const gameResponse = await http.post('/api/game/deplacement/decors/' + decorId, {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    gameStore.setGame(gameResponse.data)
  } catch (error: unknown) {
    throw error
  } finally {
    gameStore.setIsLoadingAction(false)
  }
}

export async function answerDialog(dialogId: number): Promise<void> {
  const gameStore = useGameStore()
  const playerStore = usePlayerStore()

  try {
    gameStore.setIsLoadingAction(true)
    const gameResponse = await http.post('/api/game/answer/dialogues/' + dialogId, {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    gameStore.setGame(gameResponse.data)
  } catch (error: unknown) {
    throw error
  } finally {
    gameStore.setIsLoadingAction(false)
  }
}

export async function findFindableObject(findableObjectId: number): Promise<void> {
  const gameStore = useGameStore()
  const playerStore = usePlayerStore()

  try {
    gameStore.setIsLoadingAction(true)
    const gameResponse = await http.post('/api/game/find/findable_objects/' + findableObjectId, {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    gameStore.setGame(gameResponse.data)
  } catch (error: unknown) {
    throw error
  } finally {
    gameStore.setIsLoadingAction(false)
  }
}
