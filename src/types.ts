export interface Wand {
  wood: string;
  core: string;
  length: number | null;
}

export interface Character {
  id: string;
  name: string;
  species: string;
  gender: string;
  house: string;
  actor: string;
  alive: boolean;
  image: string;
  wand: Wand;
}