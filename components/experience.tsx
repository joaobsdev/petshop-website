import { Sparkles, ShoppingBag, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: ShoppingBag,
    title: "Compra rápida",
    description: "Para quando você precisa de praticidade no dia a dia"
  },
  {
    icon: Heart,
    title: "Escolha com calma",
    description: "Ambiente acolhedor para escolher o melhor para seu pet"
  },
  {
    icon: Sparkles,
    title: "Momentos felizes",
    description: "Fazemos parte da rotina e dos passeios do seu melhor amigo"
  }
]

export function Experience() {
  return (
    <section id="sobre" className="py-20 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Nossa Experiência
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Mais do que um pet shop, uma experiência de cuidado
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Seja para uma compra rápida ou para escolher com calma o melhor para seu pet, a Paw Pet é o lugar certo. Queremos fazer parte da rotina, dos passeios e dos momentos felizes do seu melhor amigo.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-card hover:-translate-y-1"
            >
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
