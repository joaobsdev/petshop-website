import { Check } from "lucide-react"
import Image from "next/image"

const benefits = [
  "Indicamos o produto ideal para o seu pet",
  "Respeitamos as necessidades de cada fase",
  "Priorizamos qualidade, segurança e bem-estar",
  "Criamos um ambiente acolhedor para você e seu pet"
]

export function Care() {
  return (
    <section id="cuidados" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
                Nosso Diferencial
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
                Cuidado que faz a diferença
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Na Paw Pet, cada pet é único. Por isso, nosso atendimento é próximo, humano e cheio de atenção aos detalhes.
              </p>
            </div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-secondary-foreground" />
                  </div>
                  <p className="text-foreground font-medium text-lg">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-primary/20 border border-primary/30 rounded-2xl p-6">
              <p className="font-serif text-xl md:text-2xl text-foreground font-semibold text-center">
                Aqui, seu pet é tratado como merece: com amor de verdade.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              <div className="absolute top-8 -left-8 w-32 h-32 bg-primary/40 rounded-full blur-2xl"></div>
              <div className="absolute bottom-8 -right-8 w-40 h-40 bg-secondary/30 rounded-full blur-2xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-full">
                <Image
                  src="/images/pet-care.jpg"
                  alt="Cuidado especial com pets"
                  width={500}
                  height={625}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
