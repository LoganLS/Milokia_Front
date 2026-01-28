<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import { type RouteLocation, useRouter } from 'vue-router'
import * as yup from 'yup'
import { ref } from 'vue'
import { usePlayerStore } from '@/stores/player'
import { login } from '@/services/api/player'
import type { LoginFormType } from '@/types/interfaces/forms/LoginFormType'
import MessageApiVue from '@/components/MessageApi.vue'

const router = useRouter()
const schema = yup.object({
  email: yup.string().required().email().label('Adresse email'),
  password: yup.string().required().label('Mot de passe'),
})

const { handleSubmit } = useForm({
  validationSchema: schema,
})

const { value: email, errorMessage: emailError } = useField('email')
const { value: password, errorMessage: passwordError } = useField('password')

const loading = ref(false)

const playerStore = usePlayerStore()
const onSubmit = handleSubmit(async (values) => {
  try {
    loading.value = true
    await login(values as LoginFormType)
    await router.push(playerStore.routeAfterLogin as RouteLocation)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <VContainer>
    <VRow justify="center">
      <VCol cols="12" lg="9">
        <VForm ref="form" class="mt-7" @submit.prevent="onSubmit">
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
              v-model="password"
              label="Mot de passe"
              class="mb-5"
              :error-messages="passwordError"
              type="password"
            />
          </VRow>
          <VRow justify="center">
            <VCol cols="6" class="pa-0">
              <VBtn block class="mb-5 py-6" type="submit" :loading="loading">Se connecter</VBtn>
            </VCol>
          </VRow>
          <MessageApiVue />
        </VForm>
      </VCol>
    </VRow>
  </VContainer>
</template>
