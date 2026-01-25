import type { Entity } from '@/types/interfaces/api/entity'

export interface Chapter extends Entity {
  name: string
  description: string
  picturePath: string
}
