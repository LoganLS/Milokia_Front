<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import { type RouteLocation, useRouter } from 'vue-router'
import * as yup from 'yup'
import { ref } from 'vue'
import { usePlayerStore } from '@/stores/player'
import MessageApiVue from '@/components/MessageApi.vue'
import { sendBackEmailConfirmation } from '@/services/api/player'
import type { SendBackEmailConfirmationFormType } from '@/types/interfaces/forms/SendBackEmailConfirmationFormType'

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
    await sendBackEmailConfirmation(values as SendBackEmailConfirmationFormType)
    await router.push(playerStore.routeAfterSendBackEmailConfirmation as RouteLocation)
  } catch (e) {
    console.log(e)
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
