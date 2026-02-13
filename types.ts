
export enum GameState {
  INTRO = 'INTRO',
  WORDLE = 'WORDLE',
  SCRAMBLE = 'SCRAMBLE',
  TUG = 'TUG',
  MEMORY = 'MEMORY',
  ARCHERY = 'ARCHERY',
  PROPOSAL = 'PROPOSAL',
  ACCEPTED = 'ACCEPTED'
}

export interface GameProps {
  onComplete: () => void;
}
