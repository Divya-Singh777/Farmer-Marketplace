"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { SalesAnalytics } from "@/components/farmer/sales-analytics"
import { useAuth } from "@/hooks/use-auth"

export default function FarmerAnalyticsPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "farmer") {
      router.push("/login")
    }
  }, [isAuthenticated, user, router])

  if (!isAuthenticated || user?.role !== "farmer") {
    return null
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Sales Analytics</h1>
          <p className="text-muted-foreground">Track your farm's performance and growth</p>
        </div>
        <SalesAnalytics />
      </div>
    </div>
  )
}
