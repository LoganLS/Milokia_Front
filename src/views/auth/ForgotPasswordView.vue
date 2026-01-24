<script setup lang="ts">
import ColumnMilokia from '@/components/ColumnMilokia.vue'
import ForgotPasswordForm from '@/components/forms/ForgotPasswordForm.vue'
</script>

<template>
  <VRow>
    <ColumnMilokia />
    <VCol cols="12" lg="5" class="d-flex flex-column align-center justify-center">
      <h1 class="text-center text-h3 text-md-h2">Mot de passe oublié ?</h1>
      <p class="text-subtitle-1 text-center mt-5">
        Un email sera envoyé à l'adresse email renseigné afin de pouvoir modifier votre mot de
        passe.
      </p>
      <ForgotPasswordForm class="px-16 px-lg-0" />
      <RouterLink :to="{ name: 'Login' }" class="mt-2 text-third font-weight-bold text-subtitle-1">
        Retourner sur le formulaire de connexion
      </RouterLink>
    </VCol>
  </VRow>
</template>
