<script setup lang="ts">
import ColumnMilokia from '@/components/ColumnMilokia.vue'
import ResetPasswordWithTokenForm from '@/components/forms/ResetPasswordWithTokenForm.vue'
</script>

<template>
  <VRow>
    <ColumnMilokia />
    <VCol cols="12" lg="5" class="d-flex flex-column align-center justify-center">
      <h1 class="text-center text-h3 text-md-h2">Modifier son mot de passe</h1>
      <p class="text-subtitle-1 mt-5">Veuillez renseigner un nouveau mot de passe</p>
      <ResetPasswordWithTokenForm class="px-16 px-lg-0" />
    </VCol>
  </VRow>
</template>
