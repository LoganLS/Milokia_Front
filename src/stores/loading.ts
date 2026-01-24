import { defineStore } from 'pinia'

interface LoadingState {
  appIsLoading: boolean
}

export const useLoadingStore = defineStore('loading', {
  state: (): LoadingState => ({
    appIsLoading: false,
  }),
  actions: {
    setAppIsLoading(appIsLoading: boolean) {
      this.appIsLoading = appIsLoading
    },
  },
})
