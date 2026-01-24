<script setup lang="ts">
import { type PropType } from 'vue'
import type { CrowType } from '@/types/interfaces/CrowType'
defineProps({
  crow: {
    type: Object as PropType<CrowType>,
    required: true,
  },
})
</script>

<template>
  <img
    src="/src/assets/gif/crow.gif"
    class="crow"
    :class="crow.startLeft ? 'crow-start-left' : 'crow-start-right'"
  />
</template>

<style>
.crow {
  left: -100px;
  width: 100px;
  position: absolute;
  animation: fly 10s infinite linear;
  top: v-bind(crow.top + '%');
  animation-duration: v-bind(
    crow.time * 2 + 'ms'
  ); /** x2 because we need to delay it at the end before start the next animation */
  animation-delay: v-bind(crow.timeDelay + 'ms');
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.crow-start-left {
  animation-name: flyLeftToRight;
}

.crow-start-right {
  animation-name: flyRightToLeft;
  -webkit-transform: scaleX(-1);
  transform: scaleX(-1);
}

@keyframes flyLeftToRight {
  0% {
    left: -15%;
  }
  50% {
    left: 100%;
  }
  100% {
    left: 100%;
  }
}

@keyframes flyRightToLeft {
  0% {
    left: 100%;
  }
  50% {
    left: -20%;
  }
  100% {
    left: -20%;
  }
}
</style>
