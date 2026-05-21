import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-primary/10 to-secondary/10 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Fresh from Farm
            <span className="text-primary block">to Your Table</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Discover the freshest produce, dairy, and artisan goods directly from local farmers. Support your community
            while enjoying the best quality ingredients.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link href="/products">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/farmers">Meet Our Farmers</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
