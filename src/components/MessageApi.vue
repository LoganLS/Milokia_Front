<script setup lang="ts">
import { useMessageApiStore } from '@/stores/messageApi'
import { computed } from 'vue'

const messageApiStore = useMessageApiStore()

const type = computed(() => {
  return messageApiStore.httpCode >= 400 ? 'bg-error' : 'bg-success'
})
</script>

<template>
  <VRow>
    <VCol>
      <VAlert
        v-if="messageApiStore.show"
        class="text-center font-weight-bold font-italic"
        :class="type"
      >
        {{ messageApiStore.message }}
      </VAlert>
    </VCol>
  </VRow>
</template>
