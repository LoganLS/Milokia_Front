<script setup lang="ts">
import ColumnMilokia from '@/components/ColumnMilokia.vue'
import SendBackEmailConfirmationAccountForm from '@/components/forms/SendBackEmailConfirmationAccountForm.vue'
</script>

<template>
  <VRow>
    <ColumnMilokia />
    <VCol cols="12" lg="5" class="d-flex flex-column align-center justify-center">
      <h1 class="text-center text-h3 text-md-h2">Recevoir l'email de confirmation</h1>
      <p class="text-subtitle-1 text-center mt-5">
        Un email sera envoyé à l'adresse email renseigné afin de pouvoir valider votre compte.
      </p>
      <SendBackEmailConfirmationAccountForm class="px-16 px-lg-0" />
      <RouterLink :to="{ name: 'Login' }" class="mt-2 text-third font-weight-bold text-subtitle-1">
        Retourner sur le formulaire de connexion
      </RouterLink>
    </VCol>
  </VRow>
</template>
