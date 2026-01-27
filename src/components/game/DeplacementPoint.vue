<script setup lang="ts">
import { DeplacementPoint } from '@/types/interfaces/api/game'
import { PropType } from 'vue'
import { deplacementToAnotherDecor } from '@/services/api/game'
import { useGameStore } from '@/stores/game'

defineProps({
  deplacementPoints: {
    type: Object as PropType<Array<DeplacementPoint>>,
    required: true,
  },
})

const gameStore = useGameStore()
async function onChangeDecor(deplacementPoint: DeplacementPoint) {
  if (!gameStore.isLoadingAction) {
    await deplacementToAnotherDecor(deplacementPoint.decorId)
  }
}
</script>

<template>
  <div
    v-for="deplacementPoint in deplacementPoints"
    :key="deplacementPoint.id"
    class="deplacement-point"
    :class="{ disabled: gameStore.isLoadingAction }"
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
</template>

<style scoped>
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

.deplacement-point:not(.disabled):hover .deplacement-icon {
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

.deplacement-point:not(.disabled):hover .deplacement-decor-name {
  opacity: 1;
  transform: translateY(0);
}

.deplacement-point.disabled {
  opacity: 0.4;
  pointer-events: none;
}
</style>
