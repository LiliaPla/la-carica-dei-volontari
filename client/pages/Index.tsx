import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Users,
  Award,
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";
import { nome_associazione } from "@/constant/global";
import Logo from "@/components/ui/logo";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero_section";
import CinqueXMille from "@/components/cinque_x_mille";
import CaroselloCani from "@/components/carosello_cani";

interface Dog {
  id: string;
  name: string;
  breed: string;
  age: string;
  size: string;
  image: string;
  description: string;
  personality: string[];
}

const featuredDogs: Dog[] = [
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
    personality: ["Affettuosa", "Giocherellona", "Sociale"],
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
    personality: ["Calmo", "Intelligente", "Famiglia"],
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
    personality: ["Protettiva", "Leale", "Attiva"],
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
    personality: ["Energico", "Curioso", "Intelligente"],
  },
];

export default function Index() {
  const [currentDogIndex, setCurrentDogIndex] = useState(0);

  const nextDog = () => {
    setCurrentDogIndex((prev) => (prev + 1) % featuredDogs.length);
  };

  const prevDog = () => {
    setCurrentDogIndex(
      (prev) => (prev - 1 + featuredDogs.length) % featuredDogs.length,
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* 5x1000 Banner */}
      <CinqueXMille/>

      {/* Featured Dogs Carousel */}
      <CaroselloCani />

      {/* About Section */}
      <section id="about" className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-accent/10 text-accent">Chi Siamo</Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
                  15 anni di amore e dedizione per i nostri amici a quattro
                  zampe
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Fondata nel 2009, la nostra associazione nasce dalla passione
                  e dall'amore per gli animali. Ci dedichiamo quotidianamente al
                  salvataggio, cura e ricollocamento di cani abbandonati o
                  maltrattati.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Salvataggio e Cura
                    </h3>
                    <p className="text-muted-foreground">
                      Interveniamo in situazioni di emergenza, fornendo cure
                      mediche e riabilitazione.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Adozione Responsabile
                    </h3>
                    <p className="text-muted-foreground">
                      Seguiamo ogni adozione con cura, garantendo il benessere
                      sia del cane che della famiglia.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">
                      Educazione e Prevenzione
                    </h3>
                    <p className="text-muted-foreground">
                      Promuoviamo la cultura del rispetto animale attraverso
                      eventi e campagne educative.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <img
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80"
                  alt="Volontari"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />
                <img
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=80"
                  alt="Cani in canile"
                  className="w-full aspect-square object-cover rounded-2xl"
                />
              </div>
              <div className="space-y-6 mt-12">
                <img
                  src="https://images.unsplash.com/photo-1546975490-e8b92a360b24?auto=format&fit=crop&w=400&q=80"
                  alt="Cane felice"
                  className="w-full aspect-square object-cover rounded-2xl"
                />
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=400&q=80"
                  alt="Adozione"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-primary/10 text-primary">Contatti</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Vieni a trovarci o contattaci
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Siamo sempre disponibili per rispondere alle tue domande e
              aiutarti nel processo di adozione.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <MapPin className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  Indirizzo
                </h3>
                <p className="text-muted-foreground">
                  Via Roma 123
                  <br />
                  20100 Milano, MI
                </p>
              </div>
            </Card>

            <Card className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <Phone className="h-8 w-8 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Telefono</h3>
                <p className="text-muted-foreground">
                  +39 02 1234567
                  <br />
                  Lun-Ven: 9:00-18:00
                </p>
              </div>
            </Card>

            <Card className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Email</h3>
                <p className="text-muted-foreground">
                  info@amici4zampe.it
                  <br />
                  adozioni@amici4zampe.it
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Logo />
                <span className="font-bold text-foreground">
                  {nome_associazione}
                </span>
              </div>
              <p className="text-muted-foreground text-sm">
                Associazione no-profit dedicata al benessere degli animali dal
                2009.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Link utili</h4>
              <div className="space-y-2 text-sm">
                <a
                  href="#about"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Chi siamo
                </a>
                <a
                  href="#dogs"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Adozioni
                </a>
                <Link
                  to="/dogs"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Tutti i cani
                </Link>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Supporto</h4>
              <div className="space-y-2 text-sm">
                <a
                  href="#5x1000"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  5x1000
                </a>
                <a
                  href="#"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Donazioni
                </a>
                <a
                  href="#"
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  Volontariato
                </a>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Contatti</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Via Roma 123, Milano</p>
                <p>+39 02 1234567</p>
                <p>info@amici4zampe.it</p>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 {nome_associazione}. Tutti i diritti riservati.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
