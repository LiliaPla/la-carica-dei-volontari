import { Gender, Personalità } from "@shared/types";

function getPersonalitàAdatta(personalità: Personalità, gender: Gender): string {
  if (gender === "femmina") {
    switch (personalità) {
      case Personalità.Buffo: return Personalità.Buffa;
      case Personalità.Attivo: return Personalità.Attiva;
      case Personalità.Calmo: return Personalità.Calma;
      case Personalità.Affettuoso: return Personalità.Affettuosa;
      default: return personalità;
    }
  }
  return personalità;
}

// Funzione per elaborare un array di personalità
export function getPersonalitàAdattate(personalità: Personalità[], gender: Gender): string[] {
  return personalità.map(p => getPersonalitàAdatta(p, gender));
}