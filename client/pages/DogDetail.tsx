import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Heart,
  ArrowLeft,
  MapPin,
  Calendar,
  Shield,
  Users,
  Phone,
  Mail,
  Check,
} from "lucide-react";
import Logo from "@/components/ui/logo";
import { nome_associazione } from "@/constant/global";

interface Dog {
  id: string;
  name: string;
  breed: string;
  age: string;
  size: string;
  gender: string;
  weight: string;
  images: string[];
  description: string;
  story: string;
  personality: string[];
  medicalInfo: {
    isVaccinated: boolean;
    isSterilized: boolean;
    hasChip: boolean;
    lastVetVisit: string;
    specialNeeds: string[];
  };
  goodWith: string[];
  location: string;
  rescueDate: string;
  adoptionFee: string;
}

const dogDetails: Record<string, Dog> = {
  "1": {
    id: "1",
    name: "Luna",
    breed: "Labrador Mix",
    age: "2 anni",
    size: "Media",
    gender: "Femmina",
    weight: "22 kg",
    images: [
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1562887288-fe4bc5f70456?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Luna è una cagnolina dolce e affettuosa che ama giocare e stare in famiglia.",
    story:
      "Luna è stata trovata abbandonata in un parco quando aveva solo 6 mesi. Nonostante il difficile inizio, ha mantenuto una natura fiduciosa e gioiosa. È stata curata e riabilitata presso la nostra struttura e ora è pronta per trovare la famiglia perfetta che la amerà per sempre.",
    personality: [
      "Affettuosa",
      "Giocherellona",
      "Sociale",
      "Intelligente",
      "Energica",
    ],
    medicalInfo: {
      isVaccinated: true,
      isSterilized: true,
      hasChip: true,
      lastVetVisit: "15 Gennaio 2024",
      specialNeeds: [],
    },
    goodWith: ["Bambini", "Altri cani", "Gatti"],
    location: "Milano, Lombardia",
    rescueDate: "15 Giugno 2023",
    adoptionFee: "Contributo spese 150€",
  },
  "2": {
    id: "2",
    name: "Max",
    breed: "Golden Retriever",
    age: "4 anni",
    size: "Grande",
    gender: "Maschio",
    weight: "32 kg",
    images: [
      "https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
    ],
    description:
      "Max è un cane tranquillo e molto intelligente, perfetto per famiglie con bambini.",
    story:
      "Max è arrivato da noi dopo che la sua famiglia non poteva più prendersene cura a causa di un trasferimento. È un cane ben educato e socializzato, abituato alla vita in famiglia. Cerca una nuova casa dove poter continuare a essere il cane meraviglioso che è.",
    personality: ["Calmo", "Intelligente", "Famiglia", "Docile", "Paziente"],
    medicalInfo: {
      isVaccinated: true,
      isSterilized: true,
      hasChip: true,
      lastVetVisit: "20 Dicembre 2023",
      specialNeeds: [],
    },
    goodWith: ["Bambini", "Altri cani", "Gatti", "Anziani"],
    location: "Milano, Lombardia",
    rescueDate: "10 Novembre 2023",
    adoptionFee: "Contributo spese 200€",
  },
};

export default function DogDetail() {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAdoptionFormOpen, setIsAdoptionFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    experience: "",
    family: "",
    motivation: "",
  });

  const dog = id ? dogDetails[id] : null;

  if (!dog) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🐕</div>
          <h2 className="text-2xl font-bold text-foreground">
            Cane non trovato
          </h2>
          <p className="text-muted-foreground">
            Il cane che stai cercando non esiste o non è più disponibile.
          </p>
          <Button asChild>
            <Link to="/dogs">Torna alla lista</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the form data to a server
    alert("Richiesta di adozione inviata! Ti contatteremo presto.");
    setIsAdoptionFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link
                to="/dogs"
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Torna ai cani</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Logo />
              <span className="text-xl font-bold text-foreground">
                {nome_associazione}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Home
              </Link>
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
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[4/5] relative overflow-hidden rounded-2xl">
              <img
                src={dog.images[currentImageIndex]}
                alt={`${dog.name} - Foto ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-white/90 text-foreground">
                  {currentImageIndex + 1} di {dog.images.length}
                </Badge>
              </div>
            </div>
            {dog.images.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {dog.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      currentImageIndex === index
                        ? "border-primary"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${dog.name} - Miniatura ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dog Information */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold text-foreground">
                    {dog.name}
                  </h1>
                  <p className="text-xl text-muted-foreground">{dog.breed}</p>
                </div>
                {/* <Button
                  size="sm"
                  variant="ghost"
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Heart className="h-5 w-5" />
                </Button> */}
              </div>

              <div className="flex flex-wrap gap-3">
                <Badge className="bg-primary/10 text-primary">{dog.size}</Badge>
                <Badge
                  className={`${dog.gender === "Maschio" ? "bg-blue-100 text-blue-700" : "bg-pink-100 text-pink-700"}`}
                >
                  {dog.gender}
                </Badge>
                <Badge variant="secondary">{dog.age}</Badge>
                <Badge variant="secondary">{dog.weight}</Badge>
              </div>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {dog.description}
            </p>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">
                      Posizione
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {dog.location}
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-semibold text-foreground">
                      Con noi dal
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {dog.rescueDate}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Adoption CTA */}
            <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">
                Pronto ad adottare {dog.name}?
              </h3>
              <p className="mb-4 opacity-90">
                {dog.adoptionFee} - Include vaccinazioni, sterilizzazione e
                microchip
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Dialog
                  open={isAdoptionFormOpen}
                  onOpenChange={setIsAdoptionFormOpen}
                >
                  <DialogTrigger asChild>
                    <Button className="bg-white text-primary hover:bg-white/90 flex-1">
                      Richiedi Adozione
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>
                        Richiesta di Adozione per {dog.name}
                      </DialogTitle>
                      <DialogDescription>
                        Compila il modulo sottostante per richiedere l'adozione.
                        Ti contatteremo entro 24-48 ore.
                      </DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Nome completo</Label>
                          <Input
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone">Telefono</Label>
                          <Input
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="address">Città di residenza</Label>
                          <Input
                            id="address"
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="experience">
                          Esperienza con i cani
                        </Label>
                        <Textarea
                          id="experience"
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          placeholder="Descrivi la tua esperienza con i cani..."
                          rows={3}
                        />
                      </div>
                      <div>
                        <Label htmlFor="family">Composizione familiare</Label>
                        <Textarea
                          id="family"
                          name="family"
                          value={formData.family}
                          onChange={handleInputChange}
                          placeholder="Descrivi la tua famiglia (adulti, bambini, altri animali...)"
                          rows={3}
                        />
                      </div>
                      <div>
                        <Label htmlFor="motivation">
                          Perché vuoi adottare {dog.name}?
                        </Label>
                        <Textarea
                          id="motivation"
                          name="motivation"
                          value={formData.motivation}
                          onChange={handleInputChange}
                          placeholder="Raccontaci perché hai scelto proprio questo cane..."
                          rows={3}
                          required
                        />
                      </div>
                      <div className="flex gap-3 pt-4">
                        <Button type="submit" className="flex-1">
                          Invia Richiesta
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsAdoptionFormOpen(false)}
                        >
                          Annulla
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white/20"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Chiamaci
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="mt-16 space-y-12">
          {/* Story */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              La storia di {dog.name}
            </h2>
            <p className="text-muted-foreground leading-relaxed">{dog.story}</p>
          </Card>

          {/* Personality & Compatibility */}
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Users className="mr-2 h-5 w-5 text-primary" />
                Personalità
              </h3>
              <div className="flex flex-wrap gap-2">
                {dog.personality.map((trait) => (
                  <Badge key={trait} variant="secondary" className="text-sm">
                    {trait}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                <Heart className="mr-2 h-5 w-5 text-primary" />
                Va d'accordo con
              </h3>
              <div className="space-y-2">
                {dog.goodWith.map((item) => (
                  <div key={item} className="flex items-center space-x-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Medical Information */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
              <Shield className="mr-2 h-6 w-6 text-primary" />
              Informazioni Mediche
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Vaccinato</span>
                  <div className="flex items-center space-x-2">
                    <Check
                      className={`h-4 w-4 ${dog.medicalInfo.isVaccinated ? "text-green-600" : "text-gray-400"}`}
                    />
                    <span className="font-medium">
                      {dog.medicalInfo.isVaccinated ? "Sì" : "No"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Sterilizzato</span>
                  <div className="flex items-center space-x-2">
                    <Check
                      className={`h-4 w-4 ${dog.medicalInfo.isSterilized ? "text-green-600" : "text-gray-400"}`}
                    />
                    <span className="font-medium">
                      {dog.medicalInfo.isSterilized ? "Sì" : "No"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Microchip</span>
                  <div className="flex items-center space-x-2">
                    <Check
                      className={`h-4 w-4 ${dog.medicalInfo.hasChip ? "text-green-600" : "text-gray-400"}`}
                    />
                    <span className="font-medium">
                      {dog.medicalInfo.hasChip ? "Sì" : "No"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-muted-foreground">
                    Ultima visita veterinaria
                  </span>
                  <div className="font-medium">
                    {dog.medicalInfo.lastVetVisit}
                  </div>
                </div>
                {dog.medicalInfo.specialNeeds.length > 0 && (
                  <div>
                    <span className="text-muted-foreground">
                      Esigenze speciali
                    </span>
                    <div className="space-y-1">
                      {dog.medicalInfo.specialNeeds.map((need, index) => (
                        <div
                          key={index}
                          className="text-sm font-medium text-orange-600"
                        >
                          {need}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Contact Information */}
          <Card className="p-8 text-center bg-gradient-to-br from-primary/5 to-accent/5">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Hai domande su {dog.name}?
            </h2>
            <p className="text-muted-foreground mb-6">
              Il nostro team è qui per aiutarti nel processo di adozione e
              rispondere a tutte le tue domande.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary hover:bg-primary/90">
                <Phone className="mr-2 h-4 w-4" />
                +39 02 1234567
              </Button>
              <Button variant="outline">
                <Mail className="mr-2 h-4 w-4" />
                adozioni@amici4zampe.it
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
