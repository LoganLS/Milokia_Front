import { DialogueTypeEnum } from '@/enums/dialogueTypeEnum'

export interface Game {
  dialogue: Dialogue | null
  currentDecor: {
    id: number
    picturePath: string
    deplacementPoints: Array<DeplacementPoint>
  }
  inventory: Inventory
  findableObjects: Array<FindableObject>
}

export interface DeplacementPoint {
  id: number
  positionTop: string
  positionLeft: string
  decorId: number
  decorName: string
}

export interface Dialogue {
  dialogueType: DialogueTypeEnum
  date: string
  dialogueDetail: {
    text: string | null
    answers: Array<AnswerDialogue>
    character: Character | null
    eventPicturePath: string | null
    eventSound: string | null
    notificationTitle: string | null
  }
}

export interface AnswerDialogue {
  dialogueId: number
  answer: string
}

export interface Character {
  picturePath: string
  baseFriendShipLevel: number
}

export interface Inventory {
  objects: Array<Object>
}

interface Object {
  id: number
  name: string
  picturePath: string
}

export interface FindableObject {
  object: Object
  positionTop: string
  positionLeft: string
}
