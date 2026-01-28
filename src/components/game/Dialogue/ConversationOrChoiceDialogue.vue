<script setup lang="ts">
import { PropType } from 'vue'
import { Dialogue } from '@/types/interfaces/api/game'

defineProps({
  dialogue: {
    type: Object as PropType<Dialogue>,
    required: true,
  },
})

const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL
</script>

<template>
  <div class="section-character">
    <VSheet
      v-if="dialogue.dialogueDetail.text"
      elevation="12"
      rounded
      class="section-dialogue bg-secondary"
    >
      <p class="text-pre-wrap">
        {{ dialogue.dialogueDetail.text }}
      </p>
    </VSheet>

    <div v-if="dialogue.dialogueDetail.character" class="character-image">
      <VImg :src="apiPath + dialogue.dialogueDetail.character.picturePath" cover />
    </div>
  </div>
</template>

<style scoped>
.section-character {
  position: relative;
  width: 50%;
  display: flex;
}

.section-dialogue {
  padding: 15px 20px;
  width: 50%;
  z-index: 2;
}

.character-image {
  width: 60%;
  position: absolute;
  z-index: 1;
  left: 50%;
}
</style>
