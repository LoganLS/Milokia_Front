<script setup lang="ts">
import { onMounted } from 'vue'
import { useGameStore } from '@/stores/game'
import { deplacementToAnotherDecor, loadGame } from '@/services/api/game'
import { useLoadingStore } from '@/stores/loading'
import { DeplacementPoint } from '@/types/interfaces/api/game'

const gameStore = useGameStore()
const loadingStore = useLoadingStore()
const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL

onMounted(async () => {
  await loadGame()
})

async function onChangeDecor(deplacementPoint: DeplacementPoint) {
  if (!gameStore.isLoadingAction) {
    await deplacementToAnotherDecor(deplacementPoint.decorId)
  }
}
</script>

<template>
  <VContainer>
    <VRow>
      <VCol cols="12" md="11" xl="8" class="ma-auto">
        <VSheet
          v-if="!loadingStore.appIsLoading && gameStore.game"
          class="game-scene"
          rounded
          :style="{
            backgroundImage: `url(${apiPath + gameStore.game.currentDecor.picturePath})`,
          }"
        >
          <div
            v-for="deplacementPoint in gameStore.game.currentDecor.deplacementPoints"
            :key="deplacementPoint.id"
            class="deplacement-point"
            :style="{
              top: deplacementPoint.positionTop,
              left: deplacementPoint.positionLeft,
            }"
            @click="onChangeDecor(deplacementPoint)"
          >
            <div class="deplacement-decor-name">
              {{ deplacementPoint.decorName }}
            </div>
            <VIcon class="deplacement-icon" size="40">mdi-foot-print</VIcon>
          </div>
        </VSheet>
      </VCol>
    </VRow>
  </VContainer>
</template>

<style scoped>
.game-scene {
  height: 85vh;
  margin-top: 20px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.deplacement-point {
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  z-index: 10;
}

.deplacement-icon {
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  border: 2px solid white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

.deplacement-point:hover .deplacement-icon {
  transform: scale(1.1);
  background: rgba(0, 0, 0, 0.7);
}

.deplacement-decor-name {
  margin-bottom: 4px;
  padding: 2px 6px;
  font-size: 12px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: 4px;
  white-space: nowrap;
  opacity: 0;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  pointer-events: none;
  transform: translateY(4px);
}

.deplacement-point:hover .deplacement-decor-name {
  opacity: 1;
  transform: translateY(0);
}
</style>
