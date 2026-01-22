import { Button } from "@/components/ui/button"
import { PawPrint, ArrowRight, MessageCircle, Star } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary-foreground/10 rounded-full mb-8">
            <PawPrint className="w-10 h-10" />
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Venha conhecer a Paw Pet
          </h2>
          
          <p className="text-xl opacity-90 mb-4 max-w-2xl mx-auto leading-relaxed">
            Estamos prontos para receber você e seu pet de patinhas abertas.
          </p>
          
          <p className="text-lg font-semibold mb-10">
            Porque quem ama, cuida. E quem cuida, escolhe a Paw Pet.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg"
            >
              Conheça a Paw Pet
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 font-semibold px-8 py-6 text-lg bg-transparent"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Fale com a gente
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 font-semibold px-8 py-6 text-lg bg-transparent"
            >
              <Star className="w-5 h-5 mr-2" />
              Garanta o melhor
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
