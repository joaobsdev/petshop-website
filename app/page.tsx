import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { Care } from "@/components/care"
import { Experience } from "@/components/experience"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Products />
      <Care />
      <Experience />
      <CTA />
      <Footer />
    </main>
  )
}
