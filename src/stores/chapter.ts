import { defineStore } from 'pinia'
import type { Chapter } from '@/types/interfaces/api/chapter'

interface ChapterState {
  chapters: Array<Chapter>
}

export const useChapterStore = defineStore('chapter', {
  state: (): ChapterState => ({
    chapters: [],
  }),
  actions: {
    setChapters(chapters: Array<Chapter>) {
      this.chapters = chapters
    },
  },
  persist: true,
})
