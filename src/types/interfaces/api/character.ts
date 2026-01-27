import type { Entity } from '@/types/interfaces/api/entity'
import { CharacterCategoryEnum } from '@/enums/characterCategory.enum'

export interface Character extends Entity {
  firstName: string
  lastName: string
  age: string
  description: string
  category: CharacterCategoryEnum
  profilePicturePath: string
  picturePath: string
}
