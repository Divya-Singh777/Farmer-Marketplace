"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, DollarSign, Users, Package, ShoppingCart } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"

const salesTrendData = [
  { month: "Jan", revenue: 12400, orders: 124, users: 45 },
  { month: "Feb", revenue: 15398, orders: 158, users: 52 },
  { month: "Mar", revenue: 18800, orders: 195, users: 68 },
  { month: "Apr", revenue: 22908, orders: 232, users: 78 },
  { month: "May", revenue: 26800, orders: 268, users: 89 },
  { month: "Jun", revenue: 31800, orders: 318, users: 102 },
]

const seasonalData = [
  { season: "Spring", vegetables: 45, fruits: 25, grains: 15, dairy: 15 },
  { season: "Summer", vegetables: 35, fruits: 40, grains: 12, dairy: 13 },
  { season: "Fall", vegetables: 50, fruits: 30, grains: 12, dairy: 8 },
  { season: "Winter", vegetables: 40, fruits: 15, grains: 25, dairy: 20 },
]

const topFarmersData = [
  { name: "Green Valley Farm", revenue: 8450, orders: 89 },
  { name: "Sunrise Poultry", revenue: 6230, orders: 67 },
  { name: "Mountain Orchard", revenue: 5890, orders: 78 },
  { name: "Heritage Mills", revenue: 4560, orders: 45 },
  { name: "Herb Haven", revenue: 3240, orders: 34 },
]

const categoryDistribution = [
  { name: "Vegetables", value: 40, color: "#059669" },
  { name: "Fruits", value: 25, color: "#10b981" },
  { name: "Grains", value: 20, color: "#34d399" },
  { name: "Dairy", value: 15, color: "#6ee7b7" },
]

export function AdminAnalytics() {
  const currentMonth = salesTrendData[salesTrendData.length - 1]
  const previousMonth = salesTrendData[salesTrendData.length - 2]

  const revenueGrowth = ((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100
  const orderGrowth = ((currentMonth.orders - previousMonth.orders) / previousMonth.orders) * 100
  const userGrowth = ((currentMonth.users - previousMonth.users) / previousMonth.users) * 100

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">${currentMonth.revenue.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <div className="flex items-center gap-1 mt-1">
                  {revenueGrowth > 0 ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={`text-xs ${revenueGrowth > 0 ? "text-green-600" : "text-red-600"}`}>
                    {revenueGrowth > 0 ? "+" : ""}
                    {revenueGrowth.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{currentMonth.orders}</p>
                <p className="text-sm text-muted-foreground">Monthly Orders</p>
                <div className="flex items-center gap-1 mt-1">
                  {orderGrowth > 0 ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={`text-xs ${orderGrowth > 0 ? "text-green-600" : "text-red-600"}`}>
                    {orderGrowth > 0 ? "+" : ""}
                    {orderGrowth.toFixed(1)}%
                  </span>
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
                <p className="text-2xl font-bold">{currentMonth.users}</p>
                <p className="text-sm text-muted-foreground">New Users</p>
                <div className="flex items-center gap-1 mt-1">
                  {userGrowth > 0 ? (
                    <TrendingUp className="h-3 w-3 text-green-600" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-red-600" />
                  )}
                  <span className={`text-xs ${userGrowth > 0 ? "text-green-600" : "text-red-600"}`}>
                    {userGrowth > 0 ? "+" : ""}
                    {userGrowth.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-chart-1/10 rounded-lg">
                <Package className="h-6 w-6 text-chart-1" />
              </div>
              <div>
                <p className="text-2xl font-bold">89</p>
                <p className="text-sm text-muted-foreground">Active Products</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-green-600">+5.2%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
                <Area type="monotone" dataKey="revenue" stroke="#059669" fill="#059669" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Orders Growth */}
        <Card>
          <CardHeader>
            <CardTitle>Orders Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Seasonal Forecast */}
        <Card>
          <CardHeader>
            <CardTitle>Seasonal Product Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={seasonalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="season" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="vegetables" stackId="a" fill="#059669" />
                <Bar dataKey="fruits" stackId="a" fill="#10b981" />
                <Bar dataKey="grains" stackId="a" fill="#34d399" />
                <Bar dataKey="dairy" stackId="a" fill="#6ee7b7" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Product Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Farmers */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Farmers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topFarmersData.map((farmer, index) => (
              <div key={farmer.name} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Badge variant="secondary">#{index + 1}</Badge>
                  <div>
                    <p className="font-medium">{farmer.name}</p>
                    <p className="text-sm text-muted-foreground">{farmer.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">${farmer.revenue.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Revenue</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
