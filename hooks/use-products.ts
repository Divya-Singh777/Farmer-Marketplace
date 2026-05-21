"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { allProducts as initialProducts, Product } from "@/lib/mock-data"

interface ProductsState {
  products: Product[]
  addProduct: (product: Omit<Product, "id" | "rating" | "reviewCount">) => void
  removeProduct: (productId: string) => void
  updateStock: (productId: string, inStock: boolean) => void
}

export const useProducts = create<ProductsState>()(
  persist(
    (set) => ({
      products: initialProducts,
      addProduct: (product) => {
        set((state) => {
          const newProduct: Product = {
            ...product,
            id: `prod_${Date.now()}`,
            rating: 5.0,
            reviewCount: 0,
          }
          return { products: [newProduct, ...state.products] }
        })
      },
      removeProduct: (productId) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== productId),
        }))
      },
      updateStock: (productId, inStock) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === productId ? { ...p, inStock } : p
          ),
        }))
      },
    }),
    {
      name: "products-storage-v1",
    }
  )
)
