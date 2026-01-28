<script setup lang="ts">
import { onMounted } from 'vue'
import { useChapterStore } from '@/stores/chapter'
import { loadChapters } from '@/services/api/chapter'

const chapterStore = useChapterStore()
const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL

onMounted(() => {
  loadChapters()
})
</script>

<template>
  <VContainer>
    <VRow>
      <VCol
        v-for="(chapter, indexChapter) in chapterStore.chapters"
        :key="indexChapter"
        cols="12"
        sm="6"
        lg="4"
        class="d-flex flex-column align-center mb-4"
      >
        <VCard class="w-100 bg-primary">
          <VImg :src="apiPath + chapter.picturePath" cover height="400px" />
          <VCardTitle class="text-center font-bold bg-primary">
            {{ chapter.name }}
          </VCardTitle>
          <VDivider />
          <VCardText class="text-center font-italic bg-third">
            {{ chapter.description }}
          </VCardText>
        </VCard>
      </VCol>
    </VRow>
  </VContainer>
</template>
