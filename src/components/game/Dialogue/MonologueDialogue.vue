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

</template>

<style scoped></style>
