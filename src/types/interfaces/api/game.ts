export interface Game {
  currentDecor: {
    id: number
    picturePath: string
    deplacementPoints: Array<DeplacementPoint>
  }
}

export interface DeplacementPoint {
  id: number
  positionTop: string
  positionLeft: string
  decorId: number
  decorName: string
}
