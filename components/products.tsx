import { Card, CardContent } from "@/components/ui/card"
import { Utensils, Gamepad2, Shirt, Sparkles, Heart } from "lucide-react"
import Image from "next/image"

const products = [
  {
    icon: Utensils,
    title: "Rações e petiscos selecionados",
    description: "Alimentação de qualidade para todas as necessidades do seu pet"
  },
  {
    icon: Gamepad2,
    title: "Brinquedos que estimulam e divertem",
    description: "Diversão garantida para manter seu pet ativo e feliz"
  },
  {
    icon: Shirt,
    title: "Acessórios para todas as fases",
    description: "Do filhote ao idoso, temos tudo que seu pet precisa"
  },
  {
    icon: Sparkles,
    title: "Produtos de higiene e bem-estar",
    description: "Cuidados essenciais para a saúde do seu melhor amigo"
  },
  {
    icon: Heart,
    title: "Opções para saúde e conforto",
    description: "Produtos pensados para o bem-estar completo"
  }
]

export function Products() {
  return (
    <section id="produtos" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Nossos Produtos
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
            Tudo o que seu pet precisa, em um só lugar
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Aqui você encontra muito mais do que produtos. Encontra confiança, carinho e um atendimento feito por quem realmente ama animais.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/pet-products.jpg"
                alt="Produtos para pets de qualidade"
                width={600}
                height={450}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg hidden md:block">
              <p className="font-serif font-bold text-lg">Qualidade</p>
              <p className="text-sm opacity-90">garantida</p>
            </div>
          </div>

          <div className="space-y-4 order-1 lg:order-2">
            {products.map((product, index) => (
              <Card 
                key={index} 
                className="border-none shadow-sm hover:shadow-md transition-shadow bg-background group"
              >
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors">
                    <product.icon className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-lg">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      {product.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <p className="text-center text-muted-foreground mt-12 text-lg">
          Cada item é escolhido com responsabilidade, pensando no que é melhor para o seu melhor amigo.
        </p>
      </div>
    </section>
  )
}
