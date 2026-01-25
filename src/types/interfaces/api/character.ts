import type { Entity } from '@/types/interfaces/api/entity'
import { CharacterCategory } from '@/enums/characterCategory.enum'

export interface Character extends Entity {
  firstName: string
  lastName: string
  age: string
  description: string
  category: CharacterCategory
  profilePicturePath: string
  picturePath: string
}
