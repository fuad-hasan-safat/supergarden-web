"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Truck, Shield, Lock, ArrowLeft } from "lucide-react"

export default function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [shippingMethod, setShippingMethod] = useState("standard")
  const [sameAsShipping, setSameAsShipping] = useState(true)

  // Mock order data
  const orderSummary = {
    subtotal: 95.97,
    discount: 19.19,
    shipping: 0,
    tax: 6.14,
    total: 82.92,
    items: [
      { name: "Snake Plant (Sansevieria)", quantity: 2, price: 29.99 },
      { name: "Monstera Deliciosa", quantity: 1, price: 45.99 },
      { name: "Organic Potting Mix", quantity: 1, price: 19.99 },
    ],
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" className="mb-4 text-green-600 hover:text-green-700 hover:bg-green-50">
            <ArrowLeft className="h-4 w-4 mr-2" />
            <a href="/cart">Back to Cart</a>
          </Button>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Secure Checkout</h1>
          <p className="text-xl text-gray-600">Complete your order and bring nature home</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            <Card className="border-green-100">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Truck className="h-5 w-5 mr-2 text-green-500" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" className="border-green-200 focus:border-green-500 focus:ring-green-500" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" className="border-green-200 focus:border-green-500 focus:ring-green-500" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    className="border-green-200 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    className="border-green-200 focus:border-green-500 focus:ring-green-500"
                  />
                </div>

                <div>
                  <Label htmlFor="address">Street Address</Label>
                  <Input id="address" className="border-green-200 focus:border-green-500 focus:ring-green-500" />
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" className="border-green-200 focus:border-green-500 focus:ring-green-500" />
                  </div>
                  <div>
                    <Label htmlFor="state">State</Label>
                    <Input id="state" className="border-green-200 focus:border-green-500 focus:ring-green-500" />
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP Code</Label>
                    <Input id="zip" className="border-green-200 focus:border-green-500 focus:ring-green-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Method */}
            <Card className="border-green-100">
              <CardHeader>
                <CardTitle className="text-xl">Shipping Method</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup value={shippingMethod} onValueChange={setShippingMethod}>
                  <div className="flex items-center space-x-2 p-4 border border-green-200 rounded-lg">
                    <RadioGroupItem value="standard" id="standard" />
                    <div className="flex-1">
                      <Label htmlFor="standard" className="font-medium">
                        Standard Shipping (5-7 business days)
                      </Label>
                      <p className="text-sm text-gray-600">Free for orders over $50</p>
                    </div>
                    <span className="font-medium text-green-600">Free</span>
                  </div>

                  <div className="flex items-center space-x-2 p-4 border border-green-200 rounded-lg">
                    <RadioGroupItem value="express" id="express" />
                    <div className="flex-1">
                      <Label htmlFor="express" className="font-medium">
                        Express Shipping (2-3 business days)
                      </Label>
                      <p className="text-sm text-gray-600">Faster delivery for your plants</p>
                    </div>
                    <span className="font-medium">$12.99</span>
                  </div>

                  <div className="flex items-center space-x-2 p-4 border border-green-200 rounded-lg">
                    <RadioGroupItem value="overnight" id="overnight" />
                    <div className="flex-1">
                      <Label htmlFor="overnight" className="font-medium">
                        Overnight Shipping (1 business day)
                      </Label>
                      <p className="text-sm text-gray-600">Get your plants tomorrow</p>
                    </div>
                    <span className="font-medium">$24.99</span>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Payment Information */}
            <Card className="border-green-100">
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <CreditCard className="h-5 w-5 mr-2 text-green-500" />
                  Payment Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card">Credit/Debit Card</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="paypal" id="paypal" />
                    <Label htmlFor="paypal">PayPal</Label>
                  </div>
                </RadioGroup>

                {paymentMethod === "card" && (
                  <div className="space-y-4 mt-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        className="border-green-200 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          className="border-green-200 focus:border-green-500 focus:ring-green-500"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          className="border-green-200 focus:border-green-500 focus:ring-green-500"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="cardName">Name on Card</Label>
                      <Input id="cardName" className="border-green-200 focus:border-green-500 focus:ring-green-500" />
                    </div>
                  </div>
                )}

                {/* Billing Address */}
                <div className="pt-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <Checkbox
                      id="sameAsShipping"
                      checked={sameAsShipping}
                      onCheckedChange={checked => setSameAsShipping(checked === true)}
                    />
                    <Label htmlFor="sameAsShipping">Billing address same as shipping</Label>
                  </div>

                  {!sameAsShipping && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="billingAddress">Billing Address</Label>
                        <Input
                          id="billingAddress"
                          className="border-green-200 focus:border-green-500 focus:ring-green-500"
                        />
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="billingCity">City</Label>
                          <Input
                            id="billingCity"
                            className="border-green-200 focus:border-green-500 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <Label htmlFor="billingState">State</Label>
                          <Input
                            id="billingState"
                            className="border-green-200 focus:border-green-500 focus:ring-green-500"
                          />
                        </div>
                        <div>
                          <Label htmlFor="billingZip">ZIP Code</Label>
                          <Input
                            id="billingZip"
                            className="border-green-200 focus:border-green-500 focus:ring-green-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <Card className="border-green-100">
              <CardHeader>
                <CardTitle className="text-xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items */}
                <div className="space-y-3">
                  {orderSummary.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <Separator className="bg-green-100" />

                {/* Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${orderSummary.subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-green-600">
                    <span>Discount (GREEN20)</span>
                    <span className="font-medium">-${orderSummary.discount.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium text-green-600">
                      {orderSummary.shipping === 0 ? "Free" : `$${orderSummary.shipping.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-medium">${orderSummary.tax.toFixed(2)}</span>
                  </div>

                  <Separator className="bg-green-100" />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-green-600">${orderSummary.total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security & Guarantees */}
            <Card className="border-green-100 bg-green-50">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-green-500" />
                  <span className="font-medium text-green-700">Secure Checkout</span>
                </div>

                <div className="space-y-2 text-sm text-green-600">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4" />
                    <span>30-day plant guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Truck className="h-4 w-4" />
                    <span>Free shipping on orders over $50</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Place Order Button */}
            <Button size="lg" className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full text-lg py-4">
              <Lock className="h-5 w-5 mr-2" />
              Complete Your Order - ${orderSummary.total.toFixed(2)}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              By placing your order, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
