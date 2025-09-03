"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  ShoppingCart,
  Star,
  Heart,
  Share2,
  Truck,
  Shield,
  Droplets,
  Sun,
  Thermometer,
  ChevronLeft,
  ChevronRight,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react"

// Mock product data - in real app this would come from API/database
const productData = {
  id: 1,
  name: "Snake Plant (Sansevieria)",
  subtitle: "Air Purifier Plant",
  price: 29.99,
  originalPrice: 39.99,
  rating: 4.9,
  reviews: 234,
  category: "Indoor Plants",
  badge: "Bestseller",
  difficulty: "Easy",
  light: "Low Light",
  images: [
    "snake plant in white ceramic pot on wooden table",
    "snake plant close up showing thick green leaves",
    "snake plant in modern living room setting",
    "snake plant care guide illustration",
  ],
  description:
    "The Snake Plant, also known as Sansevieria or Mother-in-Law's Tongue, is one of the most popular and resilient houseplants. Perfect for beginners, this stunning plant not only adds a touch of modern elegance to any space but also works as a natural air purifier, removing toxins and producing oxygen even at night.",
  features: [
    "NASA-approved air purifying plant",
    "Extremely low maintenance",
    "Tolerates low light conditions",
    "Drought resistant",
    "Pet-friendly (mildly toxic if ingested)",
    "Produces oxygen at night",
  ],
  careInstructions: {
    watering: "Water every 2-3 weeks, allow soil to dry completely between waterings",
    light: "Thrives in low to bright indirect light, avoid direct sunlight",
    temperature: "Ideal temperature range: 65-75°F (18-24°C)",
    humidity: "Average household humidity (40-50%)",
    soil: "Well-draining potting mix, cactus/succulent soil works well",
    fertilizer: "Feed monthly during spring and summer with diluted liquid fertilizer",
  },
  specifications: {
    height: "12-18 inches",
    width: "6-8 inches",
    potSize: "6 inch ceramic pot included",
    mature: "Can grow up to 3-4 feet tall",
    origin: "West Africa",
    toxicity: "Mildly toxic to pets if ingested",
  },
  inStock: true,
  stockCount: 15,
  shipping: "Free shipping on orders over $50",
}

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    date: "2 weeks ago",
    comment:
      "Absolutely love this snake plant! It arrived in perfect condition and has been thriving in my low-light apartment. Perfect for beginners like me.",
    verified: true,
    helpful: 12,
  },
  {
    id: 2,
    name: "Mike Chen",
    rating: 5,
    date: "1 month ago",
    comment:
      "Great quality plant and excellent packaging. The care instructions were very helpful. Already seeing new growth!",
    verified: true,
    helpful: 8,
  },
  {
    id: 3,
    name: "Emma Davis",
    rating: 4,
    date: "3 weeks ago",
    comment:
      "Beautiful plant, exactly as described. Only giving 4 stars because it was slightly smaller than expected, but still very happy with the purchase.",
    verified: true,
    helpful: 5,
  },
]

const relatedProducts = [
  {
    id: 2,
    name: "Peace Lily",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.7,
    image: "peace lily with white flowers",
  },
  {
    id: 3,
    name: "Monstera Deliciosa",
    price: 45.99,
    originalPrice: 59.99,
    rating: 4.8,
    image: "monstera deliciosa in modern planter",
  },
  {
    id: 4,
    name: "ZZ Plant",
    price: 32.99,
    originalPrice: 42.99,
    rating: 4.9,
    image: "zz plant in decorative pot",
  },
  {
    id: 5,
    name: "Rubber Plant",
    price: 38.99,
    originalPrice: 48.99,
    rating: 4.6,
    image: "rubber plant with glossy leaves",
  },
]

export default function ProductDetailPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productData.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productData.images.length) % productData.images.length)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-green-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-green-600">
            Shop
          </Link>
          <span>/</span>
          <Link href="#" className="hover:text-green-600">
            {productData.category}
          </Link>
          <span>/</span>
          <span className="text-gray-900">{productData.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-green-50 rounded-3xl overflow-hidden">
              <Image
                src="/abstract-geometric-shapes.png"
                alt={productData.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Image Navigation */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                onClick={prevImage}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white"
                onClick={nextImage}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>

              {/* Badge */}
              {productData.badge && (
                <Badge className="absolute top-4 left-4 bg-green-500 text-white">{productData.badge}</Badge>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {productData.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square bg-green-50 rounded-xl overflow-hidden border-2 transition-colors ${
                    currentImageIndex === index ? "border-green-500" : "border-transparent hover:border-green-300"
                  }`}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src="/abstract-geometric-shapes.png"
                      alt={`${productData.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="150px"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{productData.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{productData.subtitle}</p>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                  <span className="text-lg font-medium ml-2">{productData.rating}</span>
                </div>
                <span className="text-gray-500">({productData.reviews} reviews)</span>
              </div>

              {/* Plant Care Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  <Droplets className="h-3 w-3 mr-1" />
                  {productData.difficulty}
                </Badge>
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                  <Sun className="h-3 w-3 mr-1" />
                  {productData.light}
                </Badge>
              </div>
            </div>

            {/* Price */}
            <div className="space-y-2">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-green-600">${productData.price}</span>
                <span className="text-xl text-gray-400 line-through">${productData.originalPrice}</span>
                <Badge className="bg-red-100 text-red-700">
                  Save ${(productData.originalPrice - productData.price).toFixed(2)}
                </Badge>
              </div>
              <p className="text-green-600 font-medium">{productData.shipping}</p>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-green-700 font-medium">In Stock ({productData.stockCount} available)</span>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center border border-green-200 rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="h-10 w-10"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.min(productData.stockCount, quantity + 1))}
                    className="h-10 w-10"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex space-x-4">
                <Button size="lg" className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-full">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add a Little Green to Your Home
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`border-green-500 rounded-full ${
                    isWishlisted ? "bg-green-50 text-green-600" : "text-green-600 hover:bg-green-50"
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`} />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-green-500 text-green-600 hover:bg-green-50 rounded-full bg-transparent"
                >
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-green-100">
              <div className="flex items-center space-x-2">
                <Truck className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">Free shipping over $50</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">30-day plant guarantee</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-16">
          <TabsList className="grid w-full grid-cols-4 bg-green-50">
            <TabsTrigger
              value="description"
              className="data-[state=active]:bg-green-500 data-[state=active]:text-white"
            >
              Description
            </TabsTrigger>
            <TabsTrigger value="care" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">
              Care Guide
            </TabsTrigger>
            <TabsTrigger value="specs" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">
              Specifications
            </TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">
              Reviews ({productData.reviews})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-8">
            <Card className="border-green-100">
              <CardContent className="p-8">
                <p className="text-gray-700 leading-relaxed text-lg mb-6">{productData.description}</p>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features:</h3>
                <ul className="space-y-2">
                  {productData.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="care" className="mt-8">
            <Card className="border-green-100">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {Object.entries(productData.careInstructions).map(([key, value]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex items-center space-x-2">
                        {key === "watering" && <Droplets className="h-5 w-5 text-blue-500" />}
                        {key === "light" && <Sun className="h-5 w-5 text-yellow-500" />}
                        {key === "temperature" && <Thermometer className="h-5 w-5 text-red-500" />}
                        {key === "humidity" && <Droplets className="h-5 w-5 text-cyan-500" />}
                        {key === "soil" && <div className="w-5 h-5 bg-amber-600 rounded-full"></div>}
                        {key === "fertilizer" && <ArrowLeft className="h-5 w-5 text-green-500" />}
                        <h4 className="font-semibold text-gray-900 capitalize">{key}</h4>
                      </div>
                      <p className="text-gray-700">{value}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="specs" className="mt-8">
            <Card className="border-green-100">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {Object.entries(productData.specifications).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex justify-between items-center py-2 border-b border-green-100 last:border-b-0"
                    >
                      <span className="font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, " $1")}</span>
                      <span className="text-gray-700">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <div className="space-y-6">
              {/* Reviews Summary */}
              <Card className="border-green-100">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Customer Reviews</h3>
                      <div className="flex items-center space-x-2 mt-2">
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < productData.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                        <span className="text-lg font-medium">{productData.rating} out of 5</span>
                        <span className="text-gray-500">({productData.reviews} reviews)</span>
                      </div>
                    </div>
                    <Button className="bg-green-500 hover:bg-green-600 text-white">Write a Review</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Individual Reviews */}
              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id} className="border-green-100">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarFallback className="bg-green-100 text-green-700">
                            {review.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-900">{review.name}</h4>
                              <div className="flex items-center space-x-2">
                                <div className="flex items-center space-x-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-4 w-4 ${i < review.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                                    />
                                  ))}
                                </div>
                                {review.verified && (
                                  <Badge
                                    variant="outline"
                                    className="text-xs bg-green-50 text-green-700 border-green-200"
                                  >
                                    Verified Purchase
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <span className="text-sm text-gray-500">{review.date}</span>
                          </div>
                          <p className="text-gray-700 mb-3">{review.comment}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <button className="hover:text-green-600">Helpful ({review.helpful})</button>
                            <button className="hover:text-green-600">Reply</button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">You May Also Like</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <Link key={product.id} href={`/shop/${product.id}`} prefetch={true}>
                <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer bg-white border-green-100 hover:border-green-300">
                  <CardContent className="p-6">
                    <div className="aspect-square mb-4 overflow-hidden rounded-2xl bg-green-50 relative">
                      <Image
                        src="/abstract-geometric-shapes.png"
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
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
                        <span className="text-xl font-bold text-green-600">${product.price}</span>
                        <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                      </div>
                      <Button className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full mt-4">
                        Add to Cart
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
