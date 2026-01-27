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
  <div class="section-event">
    <VImg :src="apiPath + dialogue.dialogueDetail.eventPicturePath" cover />
  </div>
</template>

<style scoped>
.section-event {
  width: 25%;
}
</style>
