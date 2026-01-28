import http from '@/plugins/axios'
import { usePlayerStore } from '@/stores/player'
import { useHeroStore } from '@/stores/hero'

export async function loadHero(): Promise<void> {
  const heroStore = useHeroStore()

  if (heroStore.hero !== null) {
    return
  }

  const playerStore = usePlayerStore()

  try {
    const heroResponse = await http.get('/api/hero', {
      headers: { Authorization: `Bearer ${playerStore.token}` },
    })
    heroStore.setHero(heroResponse.data)
  } catch (error: unknown) {
    throw error
  }
}
