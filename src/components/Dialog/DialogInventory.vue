<script setup lang="ts">
import { Inventory } from '@/types/interfaces/api/game'
import { PropType } from 'vue'

defineProps({
  modelValue: {
    type: Boolean,
    required: true,
  },
  inventory: {
    type: Object as PropType<Inventory>,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL
</script>

<template>
  <VDialog
    :model-value="modelValue"
    @update:model-value="emit('update:modelValue', $event)"
    max-width="800"
    persistent
  >
    <VCard>
      <VCardTitle class="d-flex justify-space-between align-center bg-primary">
        <div class="d-flex align-center">
          <VIcon>mdi-bag-personal</VIcon>
          <span class="ml-2">Inventaire</span>
        </div>
        <VIcon @click="emit('update:modelValue', false)">mdi-close</VIcon>
      </VCardTitle>

      <VCardText class="bg-background">
        <VContainer>
          <VRow class="justify-center">
            <template v-if="inventory.objects.length > 0">
              <VCol
                v-for="object in inventory.objects"
                :key="object.id"
                cols="12"
                sm="6"
                md="4"
                lg="3"
                class="d-flex justify-center"
              >
                <div class="object-item">
                  <VImg :src="apiPath + object.picturePath" width="100" cover />
                  <span class="object-name">{{ object.name }}</span>
                </div>
              </VCol>
            </template>
            <span v-else>Aucun objet dans l'inventaire.</span>
          </VRow>
        </VContainer>
      </VCardText>
    </VCard>
  </VDialog>
</template>

<style scoped>
.object-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 140px;
}

.object-name {
  margin-top: 6px;
  text-align: center;
  font-style: italic;
}
</style>
