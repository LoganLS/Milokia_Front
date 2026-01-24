<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import { useLoadingStore } from '@/stores/loading'
import Menu from '@/components/Menu.vue'

const loadingStore = useLoadingStore()
const router = useRouter()
</script>

<template>
  <VApp class="bg-background">
    <Menu v-if="router.currentRoute.value.meta.requiresAuth" />
    <RouterView v-show="!loadingStore.appIsLoading" />
    <v-progress-circular
      v-show="loadingStore.appIsLoading"
      indeterminate
      color="primary"
      class="ma-auto"
      :size="100"
    />
  </VApp>
</template>
