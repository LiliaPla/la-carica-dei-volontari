import { nome_associazione } from "@/constant/global";
import Logo from "./ui/logo";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

export default function Navigation() {
    return(
        <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Logo/>
              <span className="text-xl font-bold text-foreground">
                 {nome_associazione}
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#about"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Chi Siamo
              </a>
              <a
                href="#dogs"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Adozioni
              </a>
              <a
                href="#5x1000"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                5x1000
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Contatti
              </a>
              <Link
                to="/login"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Volontarie
              </Link>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Dona Ora
              </Button>
            </div>
          </div>
        </div>
      </nav>
    )
}