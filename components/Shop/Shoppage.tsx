"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ShoppingCart, Star, Search, Filter, Grid, List, Heart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Snake Plant (Sansevieria)",
    subtitle: "Air Purifier",
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.9,
    reviews: 234,
    category: "Indoor Plants",
    image: "snake plant in white ceramic pot",
    badge: "Bestseller",
    difficulty: "Easy",
    light: "Low Light",
  },
  {
    id: 2,
    name: "Monstera Deliciosa",
    subtitle: "Swiss Cheese Plant",
    price: 45.99,
    originalPrice: 59.99,
    rating: 4.8,
    reviews: 189,
    category: "Indoor Plants",
    image: "monstera deliciosa in modern planter",
    badge: "Popular",
    difficulty: "Medium",
    light: "Bright Indirect",
  },
  {
    id: 3,
    name: "Peace Lily",
    subtitle: "Spathiphyllum",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.7,
    reviews: 156,
    category: "Indoor Plants",
    image: "peace lily with white flowers",
    badge: "Sale",
    difficulty: "Easy",
    light: "Medium Light",
  },
  {
    id: 4,
    name: "Rose Bush",
    subtitle: "Red Climbing Rose",
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.6,
    reviews: 98,
    category: "Outdoor Plants",
    image: "red rose bush in garden",
    badge: "New",
    difficulty: "Medium",
    light: "Full Sun",
  },
  {
    id: 5,
    name: "Organic Tomato Seeds",
    subtitle: "Grow Fresh at Home",
    price: 8.99,
    originalPrice: 12.99,
    rating: 4.8,
    reviews: 312,
    category: "Seeds & Bulbs",
    image: "tomato seeds packet with fresh tomatoes",
    badge: "Organic",
    difficulty: "Easy",
    light: "Full Sun",
  },
  {
    id: 6,
    name: "Handcrafted Ceramic Pot",
    subtitle: "8 Inch Planter",
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.9,
    reviews: 87,
    category: "Pots & Planters",
    image: "beautiful ceramic pot with drainage",
    badge: "Handmade",
    difficulty: "N/A",
    light: "N/A",
  },
  {
    id: 7,
    name: "Pruning Shears",
    subtitle: "Professional Grade",
    price: 24.99,
    originalPrice: 32.99,
    rating: 4.7,
    reviews: 145,
    category: "Gardening Tools",
    image: "sharp pruning shears with ergonomic handle",
    badge: "Pro Tool",
    difficulty: "N/A",
    light: "N/A",
  },
  {
    id: 8,
    name: "Organic Potting Mix",
    subtitle: "Premium Soil Blend",
    price: 19.99,
    originalPrice: 26.99,
    rating: 4.8,
    reviews: 203,
    category: "Soil & Fertilizers",
    image: "bag of organic potting soil",
    badge: "Organic",
    difficulty: "N/A",
    light: "N/A",
  },
]

const categories = [
  "All",
  "Indoor Plants",
  "Outdoor Plants",
  "Seeds & Bulbs",
  "Gardening Tools",
  "Pots & Planters",
  "Soil & Fertilizers",
]
const difficulties = ["All", "Easy", "Medium", "Hard"]
const lightRequirements = ["All", "Low Light", "Medium Light", "Bright Indirect", "Full Sun"]

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [selectedLight, setSelectedLight] = useState("All")
  const [sortBy, setSortBy] = useState("popularity")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [priceRange, setPriceRange] = useState([0, 100])
  const [showOutOfStock, setShowOutOfStock] = useState(false)

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "All" || product.difficulty === selectedDifficulty
    const matchesLight = selectedLight === "All" || product.light === selectedLight
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
    const matchesOutOfStock = showOutOfStock || product.reviews > 0

    return matchesSearch && matchesCategory && matchesDifficulty && matchesLight && matchesPrice && matchesOutOfStock
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "rating":
        return b.rating - a.rating
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return b.reviews - a.reviews // popularity
    }
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop All Plants & Products</h1>
          <p className="text-xl text-gray-600">
            Discover our complete collection of plants, tools, and gardening essentials
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 space-y-6">
            <Card className="border-green-100">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Filters
                </h3>

                {/* Search */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Search Products</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search plants & products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 border-green-200 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Category</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="border-green-200 focus:border-green-500 focus:ring-green-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Difficulty Filter */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Care Difficulty</label>
                    <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                      <SelectTrigger className="border-green-200 focus:border-green-500 focus:ring-green-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {difficulties.map((difficulty) => (
                          <SelectItem key={difficulty} value={difficulty}>
                            {difficulty}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Light Requirements */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Light Requirements</label>
                    <Select value={selectedLight} onValueChange={setSelectedLight}>
                      <SelectTrigger className="border-green-200 focus:border-green-500 focus:ring-green-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {lightRequirements.map((light) => (
                          <SelectItem key={light} value={light}>
                            {light}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Price Range: ${priceRange[0]} - ${priceRange[1]}
                    </label>
                    <div className="space-y-2">
                      <Input
                        type="range"
                        min="0"
                        max="100"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([Number.parseInt(e.target.value), priceRange[1]])}
                        className="w-full"
                      />
                      <Input
                        type="range"
                        min="0"
                        max="100"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Show Out of Stock */}
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      checked={showOutOfStock}
                      onCheckedChange={(checked) => setShowOutOfStock(checked === true)}
                      className="bg-green-500 hover:bg-green-600 text-white rounded-full"
                    />
                    <label className="text-sm font-medium text-gray-700">Show Out of Stock</label>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Products Section */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-gray-600">
                  Showing {sortedProducts.length} of {products.length} products
                </span>
              </div>

              <div className="flex items-center space-x-4">
                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48 border-green-200 focus:border-green-500 focus:ring-green-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popularity">Most Popular</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                  </SelectContent>
                </Select>

                {/* View Mode */}
                <div className="flex border border-green-200 rounded-lg overflow-hidden">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={viewMode === "grid" ? "bg-green-500 hover:bg-green-600" : ""}
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={viewMode === "list" ? "bg-green-500 hover:bg-green-600" : ""}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={viewMode === "grid" ? "grid md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
              {sortedProducts.map((product) => (
                <Link key={product.id} href={`/shop/${product.id}`} prefetch={true}>
                  <Card
                    className={`group hover:shadow-xl transition-all duration-300 cursor-pointer bg-white border-green-100 hover:border-green-300 ${
                      viewMode === "list" ? "flex" : ""
                    }`}
                  >
                    <CardContent className={`p-6 ${viewMode === "list" ? "flex items-center space-x-6 w-full" : ""}`}>
                      {/* Product Image */}
                      <div
                        className={`${viewMode === "list" ? "w-32 h-32" : "aspect-square"} mb-4 overflow-hidden rounded-2xl bg-green-50 relative`}
                      >
                        <Image
                          src={`/abstract-geometric-shapes.png`}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes={
                            viewMode === "list" ? "128px" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          }
                        />
                        {product.badge && (
                          <Badge className="absolute top-2 left-2 bg-green-500 text-white">{product.badge}</Badge>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 bg-white/80 hover:bg-white"
                        >
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Product Info */}
                      <div className={`space-y-2 ${viewMode === "list" ? "flex-1" : ""}`}>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-600">{product.subtitle}</p>
                        </div>

                        {/* Plant Care Info */}
                        {product.difficulty !== "N/A" && (
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline" className="text-xs">
                              {product.difficulty}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {product.light}
                            </Badge>
                          </div>
                        )}

                        {/* Rating */}
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                          ))}
                          <span className="text-sm text-gray-500 ml-2">
                            ({product.rating}) • {product.reviews} reviews
                          </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center space-x-2">
                          <span className="text-xl font-bold text-green-600">${product.price}</span>
                          <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                          <span className="text-sm text-green-600 font-medium">
                            Save ${(product.originalPrice - product.price).toFixed(2)}
                          </span>
                        </div>

                        {/* Add to Cart Button */}
                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white rounded-full mt-4">
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add a Little Green to Your Home
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* No Results */}
            {sortedProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="h-12 w-12 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All")
                    setSelectedDifficulty("All")
                    setSelectedLight("All")
                    setPriceRange([0, 100])
                    setShowOutOfStock(false)
                  }}
                  className="bg-green-500 hover:bg-green-600 text-white"
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
