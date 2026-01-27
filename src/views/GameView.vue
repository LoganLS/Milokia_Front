<script setup lang="ts">
import { onMounted } from 'vue'
import { useGameStore } from '@/stores/game'
import { loadGame } from '@/services/api/game'
import { useLoadingStore } from '@/stores/loading'
import Dialogue from '@/components/game/Dialogue.vue'
import DeplacementPoint from '@/components/game/DeplacementPoint.vue'
import { loadHero } from '@/services/api/hero'
import { useHeroStore } from '@/stores/hero'
import FindableObject from '@/components/game/FindableObject.vue'
import Inventory from '@/components/game/Inventory.vue'

const gameStore = useGameStore()
const heroStore = useHeroStore()
const loadingStore = useLoadingStore()
const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL

onMounted(async () => {
  await Promise.all([
    loadHero(),
    loadGame(),
  ])
})
</script>

<template>
  <VContainer>
    <VRow>
      <VCol cols="10" xl="8" class="ma-auto">
        <VSheet
          v-if="!loadingStore.appIsLoading && gameStore.game && heroStore.hero"
          class="game-scene"
          rounded
          :style="{
            backgroundImage: `url(${apiPath + gameStore.game.currentDecor.picturePath})`,
          }"
        >
          <Dialogue
            :dialogue="gameStore.game.dialogue"
            :hero="heroStore.hero"
          />
          <DeplacementPoint
            v-if="gameStore.game.dialogue === undefined"
            :deplacement-points="gameStore.game.currentDecor.deplacementPoints"
          />
          <FindableObject
            :findable-objects="gameStore.game.findableObjects"
          />
          <Inventory :inventory="gameStore.game.inventory" />
        </VSheet>
      </VCol>
    </VRow>
  </VContainer>
</template>

<style scoped>
.game-scene {
  position: relative;
  height: 85vh;
  margin-top: 20px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
