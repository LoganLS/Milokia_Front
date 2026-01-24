<script setup lang="ts">
import SocialNetworks from '@/components/SocialNetworks.vue'
import Crow from '@/components/gifs/Crow.vue'
import type { CrowType } from '@/types/interfaces/CrowType'

const crows: Array<CrowType> = [
  {
    top: 10,
    timeDelay: 6000,
    time: 8000,
    startLeft: true,
  },
  {
    top: 25,
    timeDelay: 2000,
    time: 7000,
    startLeft: false,
  },
]
</script>

<template>
  <VCol
    ref="background"
    cols="12"
    lg="7"
    class="bg-primary d-flex flex-column py-16 overflow-hidden"
  >
    <template v-for="(crow, index) in crows" :key="index">
      <Crow :crow="crow" />
    </template>
    <VRow justify="center">
      <VCol cols="10" class="d-flex" sm="8" md="7" lg="9">
        <img src="/src/assets/images/logo.png" alt="Logo Milokia" />
      </VCol>
    </VRow>
    <VRow justify="center" class="d-none d-sm-flex">
      <VCol cols="12" sm="10" md="7" lg="8" class="my-sm-5 mt-md-2 mb-md-8">
        <VCard class="bg-background px-sm-10 py-5 rounded-xl">
          <p class="text-center font-weight-bold text-h4">
            Milokia, le jeu où vous devenez le maître du scénario à travers vos propres choix...
          </p>
        </VCard>
      </VCol>
    </VRow>
    <SocialNetworks class="d-none d-sm-flex" />
  </VCol>
</template>
