<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import { type RouteLocation, useRouter } from 'vue-router'
import * as yup from 'yup'
import { ref } from 'vue'
import { register } from '@/services/api/player'
import { usePlayerStore } from '@/stores/player'
import type { RegisterFormType } from '@/types/interfaces/forms/RegisterFormType'
import MessageApiVue from '@/components/MessageApi.vue'

const router = useRouter()
const schema = yup.object({
  email: yup.string().required().email().label('Adresse email'),
  username: yup.string().required().min(6).label('Pseudo'),
  plainPassword: yup.string().required().min(5).label('Mot de passe'),
  confirmPassword: yup
    .string()
    .required()
    .min(5)
    .oneOf([yup.ref('plainPassword'), null], 'Les mots de passe sont différents')
    .label('Confirmation Mot de passe'),
})

const { handleSubmit } = useForm({
  validationSchema: schema,
})

const { value: email, errorMessage: emailError } = useField('email')
const { value: username, errorMessage: usernameError } = useField('username')
const { value: plainPassword, errorMessage: plainPasswordError } = useField('plainPassword')
const { value: confirmPassword, errorMessage: confirmPasswordError } = useField('confirmPassword')

const loading = ref(false)

const playerStore = usePlayerStore()
const onSubmit = handleSubmit(async (values) => {
  try {
    loading.value = true
    await register(values as RegisterFormType)
    await router.push(playerStore.routeAfterRegister as RouteLocation)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <VContainer>
    <VRow justify="center">
      <VCol cols="12" lg="9">
        <VForm class="mt-7" @submit.prevent="onSubmit">
          <VRow>
            <VTextField
              v-model="email"
              label="Adresse email"
              class="mb-5"
              :error-messages="emailError"
            />
          </VRow>
          <VRow>
            <VTextField
              v-model="username"
              label="Pseudo"
              class="mb-5"
              :error-messages="usernameError"
            />
          </VRow>
          <VRow>
            <VTextField
              v-model="plainPassword"
              label="Mot de passe"
              class="mb-5"
              :error-messages="plainPasswordError"
              type="password"
            />
          </VRow>
          <VRow>
            <VTextField
              v-model="confirmPassword"
              label="Confirmation du mot de passe"
              class="mb-5"
              :error-messages="confirmPasswordError"
              type="password"
            />
          </VRow>
          <VRow justify="center">
            <VCol cols="6" class="pa-0">
              <VBtn block class="mb-5 py-6" type="submit" :loading="loading">S'inscrire</VBtn>
            </VCol>
          </VRow>
          <MessageApiVue />
        </VForm>
      </VCol>
    </VRow>
  </VContainer>
</template>
