import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Heart, Search, Filter, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { nome_associazione } from "@/constant/global";
import Logo from "@/components/ui/logo";

interface Dog {
  id: string;
  name: string;
  breed: string;
  age: string;
  size: string;
  gender: string;
  image: string;
  description: string;
  personality: string[];
  isVaccinated: boolean;
  isSterilized: boolean;
  goodWith: string[];
}

const allDogs: Dog[] = [
  {
    id: "1",
    name: "Luna",
    breed: "Labrador Mix",
    age: "2 anni",
    size: "Media",
    gender: "Femmina",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=500&q=80",
    description:
      "Luna è una cagnolina dolce e affettuosa che ama giocare e stare in famiglia. È stata trovata abbandonata ma ha mantenuto una natura fiduciosa e gioiosa.",
    personality: ["Affettuosa", "Giocherellona", "Sociale"],
    isVaccinated: true,
    isSterilized: true,
    goodWith: ["Bambini", "Altri cani"],
  },
  {
    id: "2",
    name: "Max",
    breed: "Golden Retriever",
    age: "4 anni",
    size: "Grande",
    gender: "Maschio",
    image:
      "https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=500&q=80",
    description:
      "Max è un cane tranquillo e molto intelligente, perfetto per famiglie con bambini. Ha un carattere dolce e paziente.",
    personality: ["Calmo", "Intelligente", "Famiglia"],
    isVaccinated: true,
    isSterilized: true,
    goodWith: ["Bambini", "Altri cani", "Gatti"],
  },
  {
    id: "3",
    name: "Bella",
    breed: "Pastore Tedesco",
    age: "3 anni",
    size: "Grande",
    gender: "Femmina",
    image:
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=500&q=80",
    description:
      "Bella è una cagnolina protettiva e leale, ideale per chi cerca un compagno fedele. È molto intelligente e facilmente addestrabile.",
    personality: ["Protettiva", "Leale", "Attiva"],
    isVaccinated: true,
    isSterilized: true,
    goodWith: ["Adulti"],
  },
  {
    id: "4",
    name: "Charlie",
    breed: "Border Collie",
    age: "1 anno",
    size: "Media",
    gender: "Maschio",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80",
    description:
      "Charlie è un cucciolo energico e curioso che ama esplorare e imparare cose nuove. Perfetto per persone attive.",
    personality: ["Energico", "Curioso", "Intelligente"],
    isVaccinated: true,
    isSterilized: false,
    goodWith: ["Altri cani", "Persone attive"],
  },
  {
    id: "5",
    name: "Mia",
    breed: "Meticcio",
    age: "6 anni",
    size: "Piccola",
    gender: "Femmina",
    image:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80",
    description:
      "Mia è una cagnolina senior dolcissima che cerca una famiglia tranquilla dove trascorrere i suoi anni dorati.",
    personality: ["Tranquilla", "Affettuosa", "Docile"],
    isVaccinated: true,
    isSterilized: true,
    goodWith: ["Anziani", "Bambini"],
  },
  {
    id: "6",
    name: "Rocky",
    breed: "Pitbull Mix",
    age: "5 anni",
    size: "Grande",
    gender: "Maschio",
    image:
      "https://images.unsplash.com/photo-1587759522723-ec170b6dbacf?auto=format&fit=crop&w=500&q=80",
    description:
      "Rocky è un cane forte e protettivo ma incredibilmente dolce con la sua famiglia. Cerca persone esperte.",
    personality: ["Protettivo", "Leale", "Forte"],
    isVaccinated: true,
    isSterilized: true,
    goodWith: ["Adulti esperti"],
  },
];

export default function Dogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sizeFilter, setSizeFilter] = useState("all");
  const [genderFilter, setGenderFilter] = useState("all");
  const [ageFilter, setAgeFilter] = useState("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Get all unique personality tags
  const allTags = Array.from(
    new Set(allDogs.flatMap((dog) => dog.personality)),
  ).sort();

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const resetAllFilters = () => {
    setSearchTerm("");
    setSizeFilter("all");
    setGenderFilter("all");
    setAgeFilter("all");
    setSelectedTags([]);
  };

  const filteredDogs = allDogs.filter((dog) => {
    const matchesSearch =
      dog.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dog.breed.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dog.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSize = sizeFilter === "all" || dog.size === sizeFilter;
    const matchesGender = genderFilter === "all" || dog.gender === genderFilter;
    const matchesAge =
      ageFilter === "all" ||
      (ageFilter === "young" && parseInt(dog.age) <= 2) ||
      (ageFilter === "adult" &&
        parseInt(dog.age) > 2 &&
        parseInt(dog.age) <= 6) ||
      (ageFilter === "senior" && parseInt(dog.age) > 6);

    const matchesTags =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => dog.personality.includes(tag));

    return (
      matchesSearch && matchesSize && matchesGender && matchesAge && matchesTags
    );
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Torna alla home</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Logo />
              <span className="text-xl font-bold text-foreground">
                {nome_associazione}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="/#about"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Chi Siamo
              </a>
              <a
                href="/#5x1000"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                5x1000
              </a>
              <a
                href="/#contact"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contatti
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <Badge className="bg-primary/10 text-primary">Adozioni</Badge>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
            Trova il tuo nuovo migliore amico
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ogni cane merita una famiglia amorevole. Scopri chi potrebbe essere
            il compagno perfetto per te.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-2xl p-6 mb-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">
                Filtra i risultati
              </h3>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={resetAllFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Resetta filtri
            </Button>
          </div>

          {/* Search and Basic Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cerca per nome, razza o descrizione..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={sizeFilter} onValueChange={setSizeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Taglia" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutte le taglie</SelectItem>
                <SelectItem value="Piccola">Piccola</SelectItem>
                <SelectItem value="Media">Media</SelectItem>
                <SelectItem value="Grande">Grande</SelectItem>
              </SelectContent>
            </Select>

            <Select value={genderFilter} onValueChange={setGenderFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Sesso" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Maschio e Femmina</SelectItem>
                <SelectItem value="Maschio">Maschio</SelectItem>
                <SelectItem value="Femmina">Femmina</SelectItem>
              </SelectContent>
            </Select>

            <Select value={ageFilter} onValueChange={setAgeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Età" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tutte le età</SelectItem>
                <SelectItem value="young">Cucciolo (1-2 anni)</SelectItem>
                <SelectItem value="adult">Adulto (3-6 anni)</SelectItem>
                <SelectItem value="senior">Senior (7+ anni)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tag Filters */}
          <div className="space-y-3">
            <h4 className="font-medium text-foreground">
              Personalità e caratteristiche
            </h4>
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <Button
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleTag(tag)}
                  className={`text-xs transition-all ${
                    selectedTags.includes(tag)
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "hover:bg-primary/10 hover:text-primary hover:border-primary"
                  }`}
                >
                  {tag}
                  {selectedTags.includes(tag) && (
                    <span className="ml-1 font-bold">×</span>
                  )}
                </Button>
              ))}
            </div>
            {selectedTags.length > 0 && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Tag selezionati:</span>
                <div className="flex flex-wrap gap-1">
                  {selectedTags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-muted-foreground">
            Mostrando {filteredDogs.length} di {allDogs.length} cani disponibili
          </p>
        </div>

        {/* Dogs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDogs.map((dog) => (
            <Card
              key={dog.id}
              className="group hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src={dog.image}
                  alt={dog.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex flex-col space-y-2">
                  <Badge className="bg-white/90 text-foreground">
                    {dog.size}
                  </Badge>
                  <Badge
                    className={`${dog.gender === "Maschio" ? "bg-blue-100 text-blue-700" : "bg-pink-100 text-pink-700"}`}
                  >
                    {dog.gender}
                  </Badge>
                </div>
                {/* <div className="absolute top-3 right-3">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="bg-white/90 hover:bg-white p-2"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div> */}
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-foreground">
                      {dog.name}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {dog.age}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{dog.breed}</p>
                </div>

                <p className="text-sm text-muted-foreground line-clamp-3">
                  {dog.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {dog.personality.slice(0, 3).map((trait) => (
                    <Badge key={trait} variant="secondary" className="text-xs">
                      {trait}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`flex items-center ${dog.isVaccinated ? "text-green-600" : "text-orange-600"}`}
                    >
                      • Vaccinato: {dog.isVaccinated ? "Sì" : "No"}
                    </span>
                    <span
                      className={`flex items-center ${dog.isSterilized ? "text-green-600" : "text-orange-600"}`}
                    >
                      • Sterilizzato: {dog.isSterilized ? "Sì" : "No"}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Adatto per: {dog.goodWith.join(", ")}
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  <Link to={`/dog/${dog.id}`}>Conosci {dog.name}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDogs.length === 0 && (
          <div className="text-center py-12">
            <div className="space-y-4">
              <div className="text-6xl">🐕</div>
              <h3 className="text-xl font-semibold text-foreground">
                Nessun cane trovato
              </h3>
              <p className="text-muted-foreground">
                Prova a modificare i filtri di ricerca per vedere più risultati.
              </p>
              <Button onClick={resetAllFilters} variant="outline">
                Resetta filtri
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
