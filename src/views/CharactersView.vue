<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCharacterStore } from '@/stores/character'
import { loadCharacters } from '@/services/api/character'
import { CharacterCategory } from '@/enums/characterCategory.enum'

const characterStore = useCharacterStore()
const tabCategory = ref(0)
const characterCategories = [
  { key: CharacterCategory.MAN_FRIEND, label: 'Garçons' },
  { key: CharacterCategory.WOMAN_FRIEND, label: 'Filles' },
  { key: CharacterCategory.FAMILY, label: 'Famille' },
]
const apiPath = import.meta.env.VITE_APP_BACKEND_BASE_URL

onMounted(() => {
  loadCharacters()
})
</script>

<template>
  <VContainer>
    <VRow>
      <VCol cols="8 ma-auto">
        <VTabs v-model="tabCategory" color="third" fixed-tabs slider-transition="grow">
          <VTab
            v-for="category in characterCategories"
            :key="category.key"
          >
            {{ category.label }}
          </VTab>
        </VTabs>

        <VTabsWindow v-model="tabCategory">
          <VTabsWindowItem v-for="category in characterCategories" :key="category.key">
            <VCard
              v-for="character in characterStore.charactersByCategory(category.key)"
              :key="character.firstName"
              class="mb-4 bg-fourth"
            >
              <VCardText class="d-flex align-center">
                <VAvatar :image="apiPath + character.profilePicturePath" size="80" class="mr-4" />
                <VCardTitle>
                  {{ character.firstName }} {{ character.lastName }} — {{ character.age }} ans
                </VCardTitle>
              </VCardText>

              <VCardText>
                {{ character.description }}
              </VCardText>
            </VCard>
          </VTabsWindowItem>
        </VTabsWindow>
      </VCol>
    </VRow>
  </VContainer>
</template>
