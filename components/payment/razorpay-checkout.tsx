"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Shield, Truck } from "lucide-react"

interface CheckoutItem {
  id: string
  name: string
  price: number
  quantity: number
  farmer: string
}

interface RazorpayCheckoutProps {
  items: CheckoutItem[]
  subtotal: number
  shipping: number
  total: number
  onPaymentSuccess: (paymentId: string) => void
  onPaymentError: (error: string) => void
}

export function RazorpayCheckout({
  items,
  subtotal,
  shipping,
  total,
  onPaymentSuccess,
  onPaymentError,
}: RazorpayCheckoutProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async () => {
    setIsProcessing(true)

    try {
      // Mock Razorpay integration - in real app this would integrate with Razorpay SDK
      // const options = {
      //   key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      //   amount: total * 100, // Amount in paise
      //   currency: 'USD',
      //   name: 'FarmMarket',
      //   description: 'Fresh produce from local farmers',
      //   handler: function (response: any) {
      //     onPaymentSuccess(response.razorpay_payment_id)
      //   },
      //   prefill: {
      //     name: 'Customer Name',
      //     email: 'customer@example.com',
      //     contact: '9999999999'
      //   },
      //   theme: {
      //     color: '#059669'
      //   }
      // }
      // const rzp = new window.Razorpay(options)
      // rzp.open()

      // Mock successful payment for demo
      setTimeout(() => {
        const mockPaymentId = `pay_${Date.now()}`
        onPaymentSuccess(mockPaymentId)
        setIsProcessing(false)
      }, 2000)
    } catch (error) {
      onPaymentError("Payment failed. Please try again.")
      setIsProcessing(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Secure Checkout
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Order Summary */}
        <div className="space-y-4">
          <h3 className="font-semibold">Order Summary</h3>
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.farmer} × {item.quantity}
                </p>
              </div>
              <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>

        <Separator />

        {/* Pricing Breakdown */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Security Features */}
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-3 border rounded-lg">
            <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">Secure Payment</p>
            <p className="text-xs text-muted-foreground">256-bit SSL encryption</p>
          </div>
          <div className="p-3 border rounded-lg">
            <Truck className="h-6 w-6 mx-auto mb-2 text-primary" />
            <p className="text-sm font-medium">Fast Delivery</p>
            <p className="text-xs text-muted-foreground">2-3 business days</p>
          </div>
        </div>

        {/* Payment Button */}
        <Button className="w-full" size="lg" onClick={handlePayment} disabled={isProcessing}>
          {isProcessing ? "Processing..." : `Pay $${total.toFixed(2)} Securely`}
        </Button>

        <div className="text-center">
          {/* <Badge variant="secondary" className="text-xs">
            Powered by Razorpay
          </Badge> */}
          <p className="text-xs text-muted-foreground mt-2">Your payment information is secure and encrypted</p>
        </div>
      </CardContent>
    </Card>
  )
}
