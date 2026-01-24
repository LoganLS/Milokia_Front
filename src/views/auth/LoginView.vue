<script setup lang="ts">
import ColumnMilokia from '@/components/ColumnMilokia.vue'
import LoginForm from '@/components/forms/LoginForm.vue'
import { validateAccountWithToken } from '@/services/api/player'
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

onMounted(() => {
  if (route.query && route.query.token) {
    validateAccountWithToken(route.query.token as string)
    router.replace({ query: {} })
  }
})
</script>

<template>
  <VRow>
    <ColumnMilokia />
    <VCol cols="12" lg="5" class="d-flex flex-column align-center justify-center">
      <h1 class="text-center text-h3 text-md-h2">Connexion</h1>
      <div class="d-flex mt-5">
        <p class="text-subtitle-1 mr-2">Pas de compte ?</p>
        <RouterLink :to="{ name: 'Register' }" class="text-third font-weight-bold text-subtitle-1">
          S'inscrire
        </RouterLink>
      </div>
      <LoginForm class="px-16 px-lg-0" />
      <RouterLink
        :to="{ name: 'ForgotPassword' }"
        class="text-third font-weight-bold text-subtitle-1 mt-2"
      >
        Mot de passe oublié ? </RouterLink
      ><br />
      <RouterLink
        :to="{ name: 'SendBackEmailConfirmationAccount' }"
        class="text-third font-weight-bold text-subtitle-1"
      >
        Email de confirmation non reçu ?
      </RouterLink>
    </VCol>
  </VRow>
</template>
