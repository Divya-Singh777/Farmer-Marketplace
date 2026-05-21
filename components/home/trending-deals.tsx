"use client"

import { ProductCard } from "@/components/product/product-card"
import { useProducts } from "@/hooks/use-products"
import { Badge } from "@/components/ui/badge"
import { TrendingUp } from "lucide-react"

export function TrendingDeals() {
  const { products } = useProducts()
  const deals = products.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 4)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-primary" />
            <Badge variant="secondary" className="text-sm">
              Limited Time
            </Badge>
          </div>
          <h2 className="text-3xl font-bold mb-4">Trending Deals</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on these popular items at special prices
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {deals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
