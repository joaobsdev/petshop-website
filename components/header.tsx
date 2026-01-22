"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, PawPrint } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
              <PawPrint className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-serif text-2xl font-bold text-foreground">
              Paw Pet
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#produtos" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
              Produtos
            </a>
            <a href="#cuidados" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
              Cuidados
            </a>
            <a href="#sobre" className="text-foreground/80 hover:text-foreground transition-colors font-medium">
              Sobre
            </a>
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-6">
              Fale Conosco
            </Button>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-foreground" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-4 animate-in slide-in-from-top-2">
            <a href="#produtos" className="text-foreground/80 hover:text-foreground transition-colors font-medium py-2">
              Produtos
            </a>
            <a href="#cuidados" className="text-foreground/80 hover:text-foreground transition-colors font-medium py-2">
              Cuidados
            </a>
            <a href="#sobre" className="text-foreground/80 hover:text-foreground transition-colors font-medium py-2">
              Sobre
            </a>
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold w-full">
              Fale Conosco
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
