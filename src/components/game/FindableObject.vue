<script setup lang="ts">
import { FindableObject } from '@/types/interfaces/api/game'
import { PropType } from 'vue'
import { findFindableObject } from '@/services/api/game'
import { useGameStore } from '@/stores/game'

defineProps({
  findableObjects: {
    type: Object as PropType<Array<FindableObject>>,
    required: true,
  },
})

const gameStore = useGameStore()
const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL

async function onFindObject(findableObject: FindableObject) {
  if (!gameStore.isLoadingAction) {
    await findFindableObject(findableObject.object.id)
  }
}
</script>

<template>
  <div
    v-for="findableObject in findableObjects"
    :key="findableObject.object.id"
    class="findable-object"
    :class="{ disabled: gameStore.isLoadingAction }"
    :style="{
      top: findableObject.positionTop,
      left: findableObject.positionLeft,
    }"
    @click="onFindObject(findableObject)"
  >
    <VImg
      :src="apiPath + findableObject.object.picturePath"
      cover
      class="findable-object-img"
      width="150px"
    />
  </div>
</template>

<style scoped>
.findable-object {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  z-index: 10;
}

.findable-object-img {
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.2s ease,
    background 0.2s ease;
}

.findable-object:not(.disabled):hover .findable-object-img {
  transform: scale(1.1);
}

.findable-object.disabled {
  opacity: 0.4;
  pointer-events: none;
}
</style>
