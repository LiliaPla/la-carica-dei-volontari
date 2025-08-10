import { type Dog, Personalità, GoodWith } from "../../shared/types"

export const featuredDogs: Dog[] = [
  {
    id: "1",
    name: "Luna",
    breed: "Labrador Mix",
    age: "2 anni",
    size: "Media",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=500&q=80",
    description:
      "Luna è una cagnolina dolce e affettuosa che ama giocare e stare in famiglia.",
    personality: [Personalità.Affettuoso, Personalità.Giocherellone, Personalità.Attivo],
    gender: "femmina",
    isVaccinated: true,
    isSterilized: true,
    goodWith: [GoodWith.Bambini, GoodWith.AltriCani, GoodWith.Gatti,],
  },
  {
    id: "2",
    name: "Max",
    breed: "Golden Retriever",
    age: "4 anni",
    size: "Grande",
    image:
      "https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=500&q=80",
    description:
      "Max è un cane tranquillo e molto intelligente, perfetto per famiglie con bambini.",
    personality: [Personalità.Calmo, Personalità.Intelligente, Personalità.Affettuoso],
    gender: "maschio",
    isVaccinated: true,
    isSterilized: true,
    goodWith: [GoodWith.Bambini, GoodWith.Anziani, GoodWith.AdultiEsperti],
  },
  {
    id: "3",
    name: "Bella",
    breed: "Pastore Tedesco",
    age: "3 anni",
    size: "Grande",
    image:
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=500&q=80",
    description:
      "Bella è una cagnolina protettiva e leale, ideale per chi cerca un compagno fedele.",
    personality: [Personalità.Protettiva, Personalità.Affettuosa, Personalità.Intelligente],
    gender: "femmina",
    isVaccinated: true,
    isSterilized: true,
    goodWith: [GoodWith.Anziani, GoodWith.AdultiEsperti, GoodWith.PersoneAttive],
  },
  {
    id: "4",
    name: "Charlie",
    breed: "Border Collie",
    age: "1 anno",
    size: "Media",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80",
    description:
      "Charlie è un cucciolo energico e curioso che ama esplorare e imparare cose nuove.",
    personality: [Personalità.Diffidente, Personalità.Affettuosa, Personalità.Intelligente],
    gender: "maschio",
    isVaccinated: true,
    isSterilized: true,
    goodWith: [GoodWith.Bambini, GoodWith.AltriCani, GoodWith.Gatti],
  },
];