<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { ref } from 'vue'
import { usePlayerStore } from '@/stores/player'
import { type RouteLocation, useRouter } from 'vue-router'
import { forgotPassword } from '@/services/api/player'
import type { ForgotPasswordFormType } from '@/types/interfaces/forms/ForgotPasswordFormType'
import MessageApiVue from '@/components/MessageApi.vue'

const router = useRouter()
const schema = yup.object({
  email: yup.string().required().email().label('Adresse email'),
})

const { handleSubmit } = useForm({
  validationSchema: schema,
})

const { value: email, errorMessage: emailError } = useField('email')

const loading = ref(false)

const playerStore = usePlayerStore()
const onSubmit = handleSubmit(async (values) => {
  try {
    loading.value = true
    await forgotPassword(values as ForgotPasswordFormType)
    await router.push(playerStore.routeAfterForgotPassword as RouteLocation)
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
          <VRow justify="center">
            <VCol cols="6" class="pa-0">
              <VBtn block class="mb-5 py-6" type="submit" :loading="loading">Envoyer</VBtn>
            </VCol>
          </VRow>
          <MessageApiVue />
        </VForm>
      </VCol>
    </VRow>
  </VContainer>
</template>
