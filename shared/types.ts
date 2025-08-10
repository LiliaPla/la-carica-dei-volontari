export enum Personalità {
  Giocherellone = "giocherellone",
  Giocherellona = "giocherellona",
  Buffo = "buffo",
  Buffa = "buffa",
  Attivo = "attivo",
  Attiva = "attiva",
  Calmo = "calmo",
  Calma = "calma",
  Affettuoso = "affettuoso",
  Affettuosa = "affettuosa",
  Intelligente = "intelligente",
  Diffidente = "diffidente",
  Leale = "leale",

  Protettivo = "protettivo",
  Protettiva = "protettiva",
}

export enum GoodWith {
  Bambini = "bambini",
  AltriCani = "altri_cani",
  Gatti = "gatti",
  Anziani = "anziani",
  AdultiEsperti = "adulti_esperti",
  PersoneAttive = "persone_attive",
}

export type Gender = "femmina" | "maschio";

export interface Dog {
  id: string;
  name: string;
  breed: string;
  age: string;
  size: string;
  gender: Gender;
  image: string;
  description: string;
  personality: Personalità[];
  isVaccinated: boolean;
  isSterilized: boolean;
  goodWith: GoodWith[];
}

export interface Volunteer {
  id: string;
  email: string;
  name: string;
  role: 'volunteer' | 'admin';
}

export interface LoginCredentials {
  email: string;
  password: string;
}
