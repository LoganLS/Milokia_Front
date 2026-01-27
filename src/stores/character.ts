import { defineStore } from 'pinia'
import type { Character } from '@/types/interfaces/api/character'
import { CharacterCategoryEnum } from '@/enums/characterCategory.enum'

interface CharacterState {
  characters: Array<Character>
}

export const useCharacterStore = defineStore('character', {
  state: (): CharacterState => ({
    characters: [],
  }),
  getters: {
    charactersByCategory: (state) => (category: CharacterCategoryEnum) =>
      state.characters.filter((c) => c.category === category),
  },
  actions: {
    setCharacters(characters: Array<Character>) {
      this.characters = characters
    },
  },
  persist: true,
})
