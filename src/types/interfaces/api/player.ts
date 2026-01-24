import type { Entity } from '@/types/interfaces/api/entity'

export interface Player extends Entity {
  email: string
  username: string
}
