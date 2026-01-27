<script setup lang="ts">
import { PropType } from 'vue'
import { Dialogue } from '@/types/interfaces/api/game'

defineProps({
  dialogue: {
    type: Object as PropType<Dialogue>,
    required: true,
  },
})
</script>

<template>
  <VSheet elevation="12" rounded class="section-notification bg-primary">
    <span class="text-h4">
      {{ dialogue.dialogueDetail.notificationTitle }}
    </span>

    <p class="pt-5 text-pre-wrap">
      {{ dialogue.dialogueDetail.text }}
    </p>
  </VSheet>
</template>

<style scoped>
.section-notification {
  max-width: 65%;
  padding: 15px 24px;
  text-align: center;
}
</style>
