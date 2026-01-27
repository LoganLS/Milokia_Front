import type { Entity } from '@/types/interfaces/api/entity'

export interface Hero extends Entity {
  firstName: string
  lastName: string
  description: string
  age: string
  profilePicture: string
}
