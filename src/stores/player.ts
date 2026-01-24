import { defineStore } from 'pinia'
import type { Player } from '@/types/interfaces/api/player'
import type { RouteLocationRaw } from 'vue-router'

interface PlayerState {
  player: Player | null
  token: string | null
  routeAfterLogin: RouteLocationRaw
  routeAfterRegister: RouteLocationRaw
  routeAfterResetPasswordWithToken: RouteLocationRaw
  routeAfterForgotPassword: RouteLocationRaw
  routeAfterSendBackEmailConfirmation: RouteLocationRaw
}

export const usePlayerStore = defineStore('player', {
  state: (): PlayerState => ({
    player: null,
    token: null,
    routeAfterLogin: { name: 'Home' },
    routeAfterRegister: { name: 'Login' },
    routeAfterResetPasswordWithToken: { name: 'Login' },
    routeAfterForgotPassword: { name: 'Login' },
    routeAfterSendBackEmailConfirmation: { name: 'Login' },
  }),
  getters: {
    playerIsConnected(state: PlayerState): boolean {
      return state.player !== null
    },
  },
  actions: {
    setPlayer(player: Player) {
      this.player = player
    },
    setToken(token: string) {
      this.token = token
    },
  },
  persist: true,
})
