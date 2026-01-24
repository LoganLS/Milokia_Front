<script setup lang="ts">
import ColumnMilokia from '@/components/ColumnMilokia.vue'
import RegisterForm from '@/components/forms/RegisterForm.vue'
</script>

<template>
  <VRow>
    <ColumnMilokia />
    <VCol cols="12" lg="5" class="d-flex flex-column align-center justify-center">
      <h1 class="text-center text-h3 text-md-h2">Inscription</h1>
      <div class="d-flex mt-5">
        <p class="text-subtitle-1 mr-2">Déjà un compte ?</p>
        <RouterLink :to="{ name: 'Login' }" class="text-third font-weight-bold text-subtitle-1">
          Se connecter
        </RouterLink>
      </div>
      <RegisterForm class="px-16 px-lg-0" />
    </VCol>
  </VRow>
</template>
