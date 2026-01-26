import { defineStore } from 'pinia'
import type { Game } from '@/types/interfaces/api/game'

interface GameState {
  game: Game | null
  isLoadingAction: boolean
}

export const useGameStore = defineStore('game', {
  state: (): GameState => ({
    game: null,
    isLoadingAction: false,
  }),
  actions: {
    setGame(game: Game) {
      this.game = game
    },
    setIsLoadingAction(isLoadingAction: boolean) {
      this.isLoadingAction = isLoadingAction
    },
  },
})
