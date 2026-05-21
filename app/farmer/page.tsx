"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/hooks/use-auth"
import {
  Package,
  DollarSign,
  TrendingUp,
  MessageCircle,
  Plus,
  BarChart3,
  WarehouseIcon as Inventory,
  Users,
} from "lucide-react"

export default function FarmerDashboard() {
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

  const recentOrders = [
    {
      id: "ORD-001",
      customer: "Sarah Johnson",
      product: "Organic Tomatoes",
      quantity: "5 lbs",
      amount: 24.95,
      status: "Completed",
    },
    {
      id: "ORD-002",
      customer: "Mike Rodriguez",
      product: "Farm Fresh Eggs",
      quantity: "2 dozen",
      amount: 10.98,
      status: "Processing",
    },
    {
      id: "ORD-003",
      customer: "Emma Wilson",
      product: "Organic Apples",
      quantity: "3 lbs",
      amount: 11.97,
      status: "Shipped",
    },
  ]

  const lowStockAlerts = [
    { name: "Farm Fresh Eggs", current: 12, minimum: 15 },
    { name: "Organic Carrots", current: 3, minimum: 10 },
  ]

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">Here's how your farm is performing today</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">$2,847</p>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600">+12.5%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-secondary/10 rounded-lg">
                  <Package className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">47</p>
                  <p className="text-sm text-muted-foreground">Orders This Week</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-xs text-green-600">+8.2%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">23</p>
                  <p className="text-sm text-muted-foreground">Active Products</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-chart-1/10 rounded-lg">
                  <MessageCircle className="h-6 w-6 text-chart-1" />
                </div>
                <div>
                  <p className="text-2xl font-bold">5</p>
                  <p className="text-sm text-muted-foreground">Unread Messages</p>
                  {5 > 0 && (
                    <Badge variant="destructive" className="text-xs mt-1">
                      New
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Low Stock Alerts */}
        {lowStockAlerts.length > 0 && (
          <Card className="mb-8 border-yellow-200 bg-yellow-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-yellow-800">
                <Package className="h-5 w-5" />
                Low Stock Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {lowStockAlerts.map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div>
                      <p className="font-medium">{alert.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Current: {alert.current} | Minimum: {alert.minimum}
                      </p>
                    </div>
                    <Button size="sm" variant="outline">
                      Restock
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Recent Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.product} - {order.quantity}
                    </p>
                  </div>
                  <div className="text-right">
                    <Badge variant={order.status === "Completed" ? "default" : "secondary"}>{order.status}</Badge>
                    <p className="font-medium mt-1">${order.amount}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full justify-start h-12" asChild>
                <a href="/farmer/products/new">
                  <Plus className="h-5 w-5 mr-3" />
                  Add New Product
                </a>
              </Button>

              <Button variant="outline" className="w-full justify-start h-12 bg-transparent" asChild>
                <a href="/farmer/analytics">
                  <BarChart3 className="h-5 w-5 mr-3" />
                  View Sales Analytics
                </a>
              </Button>

              <Button variant="outline" className="w-full justify-start h-12 bg-transparent" asChild>
                <a href="/farmer/inventory">
                  <Inventory className="h-5 w-5 mr-3" />
                  Manage Inventory
                </a>
              </Button>

              <Button variant="outline" className="w-full justify-start h-12 bg-transparent" asChild>
                <a href="/farmer/messages">
                  <MessageCircle className="h-5 w-5 mr-3" />
                  Check Messages
                  {5 > 0 && (
                    <Badge variant="destructive" className="ml-auto">
                      5
                    </Badge>
                  )}
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <Card>
          <CardHeader>
            <CardTitle>This Week's Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-primary">$847</p>
                <p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-xs text-green-600 mt-1">+15% from last week</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-secondary">18</p>
                <p className="text-sm text-muted-foreground">Orders</p>
                <p className="text-xs text-green-600 mt-1">+3 from last week</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <p className="text-2xl font-bold text-accent">4.9</p>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-xs text-green-600 mt-1">+0.2 from last week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
