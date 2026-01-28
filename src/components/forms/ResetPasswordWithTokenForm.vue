<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import { type RouteLocation, useRouter, useRoute } from 'vue-router'
import * as yup from 'yup'
import { ref } from 'vue'
import { usePlayerStore } from '@/stores/player'
import MessageApiVue from '@/components/MessageApi.vue'
import { resetPasswordWithToken } from '@/services/api/player'
import type { ResetPasswordWithTokenFormType } from '@/types/interfaces/forms/ResetPasswordWithTokenFormType'

const route = useRoute()
const router = useRouter()
const schema = yup.object({
  password: yup.string().required().min(5).label('Mot de passe'),
  confirmPassword: yup
    .string()
    .required()
    .min(5)
    .oneOf([yup.ref('password'), null], 'Les mots de passe sont différents')
    .label('Confirmation mot de passe'),
})

const { handleSubmit } = useForm({
  validationSchema: schema,
})

const { value: password, errorMessage: passwordError } = useField('password')
const { value: confirmPassword, errorMessage: confirmPasswordError } = useField('confirmPassword')

const loading = ref(false)

const playerStore = usePlayerStore()
const onSubmit = handleSubmit(async (values) => {
  try {
    loading.value = true
    values.token = route.params.token
    await resetPasswordWithToken(values as ResetPasswordWithTokenFormType)
    await router.push(playerStore.routeAfterResetPasswordWithToken as RouteLocation)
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
              v-model="password"
              label="Mot de passe"
              class="mb-5"
              :error-messages="passwordError"
              type="password"
            />
          </VRow>
          <VRow>
            <VTextField
              v-model="confirmPassword"
              label="Confirmation mot de passe"
              class="mb-5"
              :error-messages="confirmPasswordError"
              type="password"
            />
          </VRow>
          <VRow justify="center">
            <VCol cols="6" class="pa-0">
              <VBtn block class="mb-5 py-6" type="submit" :loading="loading">Valider</VBtn>
            </VCol>
          </VRow>
          <MessageApiVue />
        </VForm>
      </VCol>
    </VRow>
  </VContainer>
</template>
