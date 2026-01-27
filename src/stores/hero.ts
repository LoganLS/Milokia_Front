import { defineStore } from 'pinia'
import type { Hero } from '@/types/interfaces/api/hero'

interface HeroState {
  hero: Hero | null
}

export const useHeroStore = defineStore('hero', {
  state: (): HeroState => ({
    hero: null,
  }),
  actions: {
    setHero(hero: Hero) {
      this.hero = hero
    },
  },
  persist: true,
})
