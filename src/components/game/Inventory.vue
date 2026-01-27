<script setup lang="ts">
import { Inventory } from '@/types/interfaces/api/game'
import { PropType, ref } from 'vue'
import DialogInventory from '@/components/Dialog/DialogInventory.vue'

defineProps({
  inventory: {
    type: Object as PropType<Inventory>,
    required: true,
  },
})

const isInventoryOpen = ref(false)
</script>

<template>
  <div class="section-icon-inventory bg-fourth" @click="isInventoryOpen = true">
    <VIcon class="inventory-icon" size="50"> mdi-bag-personal </VIcon>
  </div>
  <DialogInventory v-model="isInventoryOpen" :inventory="inventory" />
</template>

<style scoped>
.section-icon-inventory {
  position: absolute;
  top: 0;
  right: -60px;
  padding: 5px;
  cursor: pointer;
}

.inventory-icon {
  transition: transform 0.5s ease;
}

.section-icon-inventory:hover {
  transform: translateX(10px);
  padding-left: 15px;
}
</style>
