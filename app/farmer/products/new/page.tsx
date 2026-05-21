"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { ProductForm } from "@/components/farmer/product-form"
import { useAuth } from "@/hooks/use-auth"
import type { Product } from "@/lib/mock-data"
import { useProducts } from "@/hooks/use-products"

export default function NewProductPage() {
  const { user, isAuthenticated } = useAuth()
  const { addProduct } = useProducts()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "farmer") {
      router.push("/login")
    }
  }, [isAuthenticated, user, router])

  const handleSave = (productData: Partial<Product>) => {
    const mapCategory = (cat: string) => {
      switch (cat) {
        case "Fresh Vegetables": return "vegetables"
        case "Fruits": return "fruits"
        case "Grains & Cereals": return "grains"
        case "Dairy Products": return "dairy"
        case "Herbs & Spices": return "herbs"
        case "Organic Produce": return "organic"
        default: return (cat || "vegetables").toLowerCase()
      }
    }

    addProduct({
      name: productData.name || "Unnamed Product",
      price: productData.price || 0,
      originalPrice: productData.originalPrice || undefined,
      image: productData.image || "/placeholder.svg",
      category: mapCategory(productData.category || ""),
      farmer: user?.name || "Local Farmer",
      description: productData.description || "",
      inStock: productData.inStock ?? true,
      unit: productData.unit || "each",
    })
    router.push("/farmer")
  }

  const handleCancel = () => {
    router.push("/farmer")
  }

  if (!isAuthenticated || user?.role !== "farmer") {
    return null
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <ProductForm onSave={handleSave} onCancel={handleCancel} />
      </div>
    </div>
  )
}
