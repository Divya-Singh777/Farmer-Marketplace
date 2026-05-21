"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { RazorpayCheckout } from "@/components/payment/razorpay-checkout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, ArrowLeft } from "lucide-react"

export default function CheckoutPage() {
  const router = useRouter()
  const [paymentComplete, setPaymentComplete] = useState(false)
  const [paymentId, setPaymentId] = useState("")

  // Mock cart items - in real app this would come from cart state
  const cartItems = [
    {
      id: "1",
      name: "Organic Tomatoes",
      price: 4.99,
      quantity: 2,
      farmer: "Green Valley Farm",
    },
    {
      id: "2",
      name: "Farm Fresh Eggs",
      price: 5.49,
      quantity: 1,
      farmer: "Sunrise Poultry",
    },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 50 ? 0 : 5.99
  const total = subtotal + shipping

  const handlePaymentSuccess = (id: string) => {
    setPaymentId(id)
    setPaymentComplete(true)
  }

  const handlePaymentError = (error: string) => {
    console.error("Payment error:", error)
    // Handle payment error
  }

  if (paymentComplete) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h1 className="text-3xl font-bold mb-2">Payment Successful!</h1>
              <p className="text-muted-foreground">
                Thank you for your order. Your fresh produce will be delivered soon.
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Payment ID</p>
                  <p className="font-mono text-sm bg-muted p-2 rounded">{paymentId}</p>
                  <p className="text-sm text-muted-foreground">Order Total</p>
                  <p className="text-2xl font-bold">${total.toFixed(2)}</p>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Button onClick={() => router.push("/buyer")} className="w-full">
                View Order Status
              </Button>
              <Button variant="outline" onClick={() => router.push("/")} className="w-full bg-transparent">
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Cart
        </Button>

        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>

                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" />
                </div>

                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Main Street" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" placeholder="Anytown" />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input id="zipCode" placeholder="12345" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="notes">Delivery Notes (Optional)</Label>
                  <Textarea id="notes" placeholder="Special delivery instructions..." />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Payment */}
          <div>
            <RazorpayCheckout
              items={cartItems}
              subtotal={subtotal}
              shipping={shipping}
              total={total}
              onPaymentSuccess={handlePaymentSuccess}
              onPaymentError={handlePaymentError}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
