import { Link } from "react-router-dom";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { ArrowRight } from "lucide-react";
import { featuredDogs } from "@/mock/dog_list";

export default function CaroselloCani() {
    return (
        <section id="dogs" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge className="bg-primary/10 text-primary">Adozioni</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              I nostri amici in cerca di famiglia
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ogni cane ha una storia unica e tanto amore da dare. Scopri chi
              potrebbe essere il tuo nuovo migliore amico.
            </p>
          </div>

          <div className="relative">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDogs.map((dog, index) => (
                <Card
                  key={dog.id}
                  className="group hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <div className="aspect-[4/5] relative overflow-hidden">
                    <img
                      src={dog.image}
                      alt={dog.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/90 text-foreground">
                        {dog.size}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex-1 space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground">
                          {dog.name}
                        </h3>
                        <p className="text-muted-foreground">
                          {dog.breed} • {dog.age}
                        </p>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {dog.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {dog.personality.map((trait) => (
                          <Badge
                            key={trait}
                            variant="secondary"
                            className="text-xs"
                          >
                            {trait}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button
                      asChild
                      className="w-full bg-primary hover:bg-primary/90 mt-4"
                    >
                      <Link to={`/dog/${dog.id}`}>Conosci {dog.name}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5"
              >
                <Link to="/dogs">
                  Vedi tutti i cani
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    )
}