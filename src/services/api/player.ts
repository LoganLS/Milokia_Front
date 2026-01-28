import type { LoginFormType } from '@/types/interfaces/forms/LoginFormType'
import http from '@/plugins/axios'
import type { RegisterFormType } from '@/types/interfaces/forms/RegisterFormType'
import { usePlayerStore } from '@/stores/player'
import type { ResetPasswordWithTokenFormType } from '@/types/interfaces/forms/ResetPasswordWithTokenFormType'
import type { SendBackEmailConfirmationFormType } from '@/types/interfaces/forms/SendBackEmailConfirmationFormType'
import type { ForgotPasswordFormType } from '@/types/interfaces/forms/ForgotPasswordFormType'
import { useMessageApiStore } from '@/stores/messageApi'
import { useLoadingStore } from '@/stores/loading'

export async function logout(): Promise<void> {
  const playerStore = usePlayerStore()
  const messageApiStore = useMessageApiStore()

  messageApiStore.$reset()
  playerStore.$reset()
}

export async function login(form: LoginFormType): Promise<void> {
  try {
    const playerStore = usePlayerStore()
    const messageApiStore = useMessageApiStore()

    const response = await http.post('/api/login', form)
    playerStore.setToken(response.data.token)
    const playerResponse = await http.get(response.headers['user-iri'] as string, {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    playerStore.setPlayer(playerResponse.data)
    messageApiStore.$reset()
  } catch (error: unknown) {
    throw error
  }
}

export async function register(form: RegisterFormType): Promise<void> {
  try {
    const messageApiStore = useMessageApiStore()

    const response = await http.post('/api/players', form)
    messageApiStore.setMessage(
      'Vous pouvez désormais valider votre compte en cliquant sur le lien envoyé par mail.',
      response.status,
    )
  } catch (error: unknown) {
    throw error
  }
}

export async function forgotPassword(form: ForgotPasswordFormType) {
  try {
    const messageApiStore = useMessageApiStore()

    const response = await http.post('/api/players/forgot_password', form)
    messageApiStore.setMessage(
      'Un mail vous permettant de modifier votre mot de passe a été envoyé.',
      response.status,
    )
  } catch (error: unknown) {
    throw error
  }
}

export async function resetPasswordWithToken(form: ResetPasswordWithTokenFormType) {
  try {
    const messageApiStore = useMessageApiStore()

    const response = await http.post('/api/players/reset_password', form)
    messageApiStore.setMessage(
      'Votre mot de passe a bien été modifié. Vous pouvez désormais vous connectez avec ce nouveau mot de passe.',
      response.status,
    )
  } catch (error: unknown) {
    throw error
  }
}

export async function sendBackEmailConfirmation(form: SendBackEmailConfirmationFormType) {
  try {
    const messageApiStore = useMessageApiStore()

    const response = await http.post('/api/players/generate_new_token', form)
    messageApiStore.setMessage(
      'Un email vous permettant de valider votre compte a été envoyé.',
      response.status,
    )
  } catch (error: unknown) {
    throw error
  }
}

export async function validateAccountWithToken(token: string) {
  const messageApiStore = useMessageApiStore()
  const loadingStore = useLoadingStore()

  try {
    loadingStore.setAppIsLoading(true)
    const response = await http.post('/api/players/validate_account', {
      token: token,
    })
    messageApiStore.setMessage('Votre compte a bien été validé', response.status)
  } catch (error: unknown) {
    throw error
  } finally {
    loadingStore.setAppIsLoading(false)
  }
}
