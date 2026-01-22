import { Button } from "@/components/ui/button"
import { Heart, ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/20 text-foreground px-4 py-2 rounded-full">
              <Heart className="w-4 h-4 text-accent" fill="currentColor" />
              <span className="text-sm font-medium">Cuidado com amor</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Cuidado, carinho e tudo o que seu pet merece
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Seu pet é parte da família — Na Paw Pet, acreditamos que esse amor merece ser retribuído com cuidado, atenção e produtos de qualidade.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-6 text-lg">
                Conheça a Paw Pet
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-foreground/20 text-foreground hover:bg-foreground/5 font-semibold px-8 py-6 text-lg bg-transparent">
                Fale com a gente
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-primary/30 rounded-[3rem] rotate-6"></div>
              <div className="absolute inset-0 bg-secondary/20 rounded-[3rem] -rotate-3"></div>
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/hero-pets.jpg"
                  alt="Cachorro e gato felizes juntos"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
