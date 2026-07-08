export type Gender = 'male' | 'female' | 'other';

export interface Player {
  id: string;
  name: string;
  gender: Gender;
}

export interface Card {
  id: string;
  categoryId: string;
  text: string;
  genderSpecific?: Gender;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  color?: string;
  locked?: boolean;
  price?: number;
  isMixer?: boolean;
}

export type GamePhase = 'idle' | 'playing' | 'finished';
