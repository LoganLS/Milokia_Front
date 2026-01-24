import { defineStore } from 'pinia'

interface MessageApiState {
  message: string
  httpCode: number
  show: boolean
}

export const useMessageApiStore = defineStore('messageApi', {
  state: (): MessageApiState => ({
    message: '',
    httpCode: 200,
    show: false,
  }),
  actions: {
    setMessage(message: string, httpCode: number) {
      this.show = false
      this.message = message
      this.httpCode = httpCode
      this.show = true
    },
  },
})
