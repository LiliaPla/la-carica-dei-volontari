import { nome_associazione } from "@/constant/global"
import { Button } from "./ui/button"
import { Award } from "lucide-react"

export default function CinqueXMille() {
    return(
        <section className="py-16 bg-gradient-to-r from-accent to-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/20 rounded-full px-6 py-2">
              <Award className="h-5 w-5 text-white" />
              <span className="text-white font-medium">
                5x1000 - Non ti costa nulla
              </span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Il tuo 5x1000 può salvare una vita
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Donando il tuo 5x1000 alla nostra associazione aiuti concretamente
              i cani in difficoltà. Non ti costa nulla e per noi significa
              tutto.
            </p>
            <div className="bg-white/10 rounded-2xl p-8 max-w-md mx-auto">
              <div className="text-white space-y-2">
                <div className="text-sm opacity-90">Codice Fiscale</div>
                <div className="text-2xl font-mono font-bold">{import.meta.env.VITE_CODICE_FISCALE}</div>
                <div className="text-sm opacity-90">
                  Associazione {nome_associazione}
                </div>
              </div>
            </div>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              onClick={() => {window.open("https://comefare.com/come-devolvere-il-5x1000-guida-a-una-scelta-semplice-e-di-valore/")}}
            >
              Scopri come donare
            </Button>
          </div>
        </div>
      </section>
    )
}