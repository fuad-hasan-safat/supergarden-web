import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import Herosection from "./Herosection"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <Herosection />

      {/* Featured Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-xl text-gray-600">Everything you need to create your perfect garden</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Indoor Plants",
                image: "snake plant and peace lily in modern pots",
                count: "50+ varieties",
                href: "/shop?category=Indoor+Plants",
              },
              {
                name: "Outdoor Plants",
                image: "colorful outdoor garden with roses and hibiscus",
                count: "100+ varieties",
                href: "/shop?category=Outdoor+Plants",
              },
              {
                name: "Seeds & Bulbs",
                image: "variety of seeds and bulbs in packets",
                count: "200+ types",
                href: "/shop?category=Seeds+%26+Bulbs",
              },
              {
                name: "Gardening Tools",
                image: "modern gardening tools and watering can",
                count: "Essential tools",
                href: "/shop?category=Gardening+Tools",
              },
              {
                name: "Pots & Planters",
                image: "beautiful ceramic and terracotta pots",
                count: "All sizes",
                href: "/shop?category=Pots+%26+Planters",
              },
              {
                name: "Soil & Care",
                image: "organic soil and fertilizer products",
                count: "Premium quality",
                href: "/shop?category=Soil+%26+Fertilizers",
              },
            ].map((category, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-green-100 hover:border-green-300"
              >
                <a href={category.href}>
                  <CardContent className="p-6">
                    <div className="aspect-square mb-4 overflow-hidden rounded-2xl">
                      <img
                        src={`/abstract-geometric-shapes.png?height=300&width=300&query=${category.image}`}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
                    <p className="text-green-600 font-medium">{category.count}</p>
                  </CardContent>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Bestselling Plants</h2>
            <p className="text-xl text-gray-600">Customer favorites that bring joy to every home</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: "Snake Plant",
                price: "$29.99",
                originalPrice: "$39.99",
                rating: 4.9,
                image: "snake plant in white ceramic pot",
                href: "/shop/1",
              },
              {
                name: "Monstera Deliciosa",
                price: "$45.99",
                originalPrice: "$59.99",
                rating: 4.8,
                image: "monstera deliciosa in modern planter",
                href: "/shop/2",
              },
              {
                name: "Peace Lily",
                price: "$24.99",
                originalPrice: "$34.99",
                rating: 4.7,
                image: "peace lily with white flowers",
                href: "/shop/3",
              },
              {
                name: "Fiddle Leaf Fig",
                price: "$89.99",
                originalPrice: "$119.99",
                rating: 4.6,
                image: "fiddle leaf fig in large pot",
                href: "/shop/4",
              },
            ].map((product, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer bg-white border-green-100 hover:border-green-300"
              >
                <a href={product.href}>
                  <CardContent className="p-6">
                    <div className="aspect-square mb-4 overflow-hidden rounded-2xl bg-green-50">
                      <img
                        src={`/abstract-geometric-shapes.png?height=300&width=300&query=${product.image}`}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                        <span className="text-sm text-gray-500 ml-2">({product.rating})</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xl font-bold text-green-600">{product.price}</span>
                        <span className="text-sm text-gray-400 line-through">{product.originalPrice}</span>
                      </div>
                      <Button className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full mt-4">
                        Add a Little Green to Your Home
                      </Button>
                    </div>
                  </CardContent>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
