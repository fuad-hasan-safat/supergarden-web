"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Plus, Minus, X, Truck, Shield, Heart, ArrowRight } from "lucide-react"

// Mock cart data - in real app this would come from state management
const initialCartItems = [
  {
    id: 1,
    name: "Snake Plant (Sansevieria)",
    subtitle: "Air Purifier Plant",
    price: 29.99,
    originalPrice: 39.99,
    quantity: 2,
    image: "snake plant in white ceramic pot",
    inStock: true,
  },
  {
    id: 2,
    name: "Monstera Deliciosa",
    subtitle: "Swiss Cheese Plant",
    price: 45.99,
    originalPrice: 59.99,
    quantity: 1,
    image: "monstera deliciosa in modern planter",
    inStock: true,
  },
  {
    id: 3,
    name: "Organic Potting Mix",
    subtitle: "Premium Soil Blend",
    price: 19.99,
    originalPrice: 26.99,
    quantity: 1,
    image: "bag of organic potting soil",
    inStock: true,
  },
]

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [promoCode, setPromoCode] = useState("")
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(id)
      return
    }
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item)),
    )
  }

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === "green20") {
      setAppliedPromo("GREEN20")
      setPromoCode("")
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const originalTotal = cartItems.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0)
  const savings = originalTotal - subtotal
  const promoDiscount = appliedPromo ? subtotal * 0.2 : 0
  const shipping = subtotal >= 50 ? 0 : 9.99
  const tax = (subtotal - promoDiscount) * 0.08
  const total = subtotal - promoDiscount + shipping + tax

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        {/* Empty Cart */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="bg-green-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingCart className="h-16 w-16 text-green-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
            <p className="text-xl text-gray-600 mb-8">
              Looks like you haven't added any plants to your cart yet. Let's change that!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full">
                <a href="/shop">Discover Your Next Plant Companion</a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-green-500 text-green-600 hover:bg-green-50 px-8 py-3 rounded-full bg-transparent"
              >
                <a href="/">Back to Home</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Your Green Cart</h1>
          <p className="text-xl text-gray-600">Review your plant selections and proceed to checkout</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-green-100">
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                  Cart Items ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
                </h2>

                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-4 p-4 bg-green-50 rounded-2xl">
                      {/* Product Image */}
                      <div className="w-24 h-24 bg-white rounded-xl overflow-hidden flex-shrink-0">
                        <img
                          src={`/abstract-geometric-shapes.png?height=150&width=150&query=${item.image}`}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.subtitle}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-lg font-bold text-green-600">${item.price}</span>
                          <span className="text-sm text-gray-400 line-through">${item.originalPrice}</span>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-green-200 rounded-lg bg-white">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-8 w-8"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="px-3 py-1 font-medium">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="h-8 w-8"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Remove Button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <div className="text-sm text-gray-400 line-through">
                          ${(item.originalPrice * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Continue Shopping */}
                <div className="mt-6 pt-6 border-t border-green-100">
                  <Button
                    variant="outline"
                    className="border-green-500 text-green-600 hover:bg-green-50 bg-transparent"
                  >
                    <a href="/shop" className="flex items-center">
                      Continue Shopping
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Promo Code */}
            <Card className="border-green-100">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Promo Code</h3>
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Enter promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="border-green-200 focus:border-green-500 focus:ring-green-500"
                    />
                    <Button onClick={applyPromoCode} className="bg-green-500 hover:bg-green-600 text-white px-6">
                      Apply
                    </Button>
                  </div>
                  {appliedPromo && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-green-600 font-medium">Code: {appliedPromo}</span>
                      <span className="text-green-600">-20% off</span>
                    </div>
                  )}
                  <p className="text-xs text-gray-500">Try code: GREEN20 for 20% off</p>
                </div>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="border-green-100">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-green-600">
                    <span>You saved</span>
                    <span className="font-medium">-${savings.toFixed(2)}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-green-600">
                      <span>Promo discount ({appliedPromo})</span>
                      <span className="font-medium">-${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">
                      {shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>

                  <Separator className="bg-green-100" />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-green-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="mt-6 pt-6 border-t border-green-100 space-y-3">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Truck className="h-4 w-4 text-green-500" />
                    <span>{shipping === 0 ? "Free shipping included" : "Free shipping on orders over $50"}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Shield className="h-4 w-4 text-green-500" />
                    <span>30-day plant guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Heart className="h-4 w-4 text-green-500" />
                    <span>Expert plant care support</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <Button
                  size="lg"
                  className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full text-lg py-3"
                >
                  <a href="/checkout">Proceed to Checkout</a>
                </Button>
              </CardContent>
            </Card>

            {/* Security Badge */}
            <Card className="border-green-100 bg-green-50">
              <CardContent className="p-4 text-center">
                <Shield className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm text-green-700 font-medium">Secure Checkout</p>
                <p className="text-xs text-green-600">Your payment information is encrypted and secure</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
