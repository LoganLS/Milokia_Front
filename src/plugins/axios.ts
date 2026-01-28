import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios'
import router from '@/router'
import { useMessageApiStore } from '@/stores/messageApi'
import { usePlayerStore } from '@/stores/player'

const config: AxiosRequestConfig = {}

if (import.meta.env.DEV) {
  config.baseURL = import.meta.env.VITE_APP_BACKEND_BASE_URL
  config.withCredentials = true
}
config.headers = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
}

const xhr = axios.create(config)

xhr.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    const playerStore = usePlayerStore()
    if (playerStore.token) {
      ;(config.headers as unknown).Authorization = 'Bearer ' + playerStore.token
    }
    return config
  },
  (error: unknown) => {
    return Promise.reject(error)
  },
)

xhr.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => {
    const messageApiStore = useMessageApiStore()
    if (error.response) {
      console.log(error)
      if (error.response.status === 401) {
        messageApiStore.setMessage("L'authentification a échoué", 401)
        router.push({ name: 'Login' })
      } else if (error.response.data['hydra:description']) {
        messageApiStore.setMessage(
          error.response.data['hydra:description'],
          error.response.request.status,
        )
      }
    } else if (error.request) {
      messageApiStore.setMessage('Une erreur est survenue.', 500)
    }

    return Promise.reject(error)
  },
)

export default xhr
