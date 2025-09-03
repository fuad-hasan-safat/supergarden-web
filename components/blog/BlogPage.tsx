"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Calendar, User, ArrowRight, Clock } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "Top 5 Easy-to-Care Plants for Beginners",
    excerpt:
      "Starting your plant journey? These resilient beauties are perfect for new plant parents and will thrive with minimal care while bringing life to your space.",
    author: "Sarah Green",
    date: "March 15, 2024",
    readTime: "5 min read",
    category: "Beginner Tips",
    image: "collection of easy care plants including snake plant and pothos",
    featured: true,
  },
  {
    id: 2,
    title: "How to Keep Your Indoor Plants Healthy Year-Round",
    excerpt:
      "Discover the secrets to maintaining thriving indoor plants through every season. From winter care to summer watering schedules, we've got you covered.",
    author: "Mike Chen",
    date: "March 12, 2024",
    readTime: "8 min read",
    category: "Plant Care",
    image: "healthy indoor plants in bright living room setting",
    featured: true,
  },
  {
    id: 3,
    title: "DIY Composting: Turning Waste into Garden Gold",
    excerpt:
      "Learn how to create nutrient-rich compost at home using kitchen scraps and yard waste. Your plants will thank you for this black gold!",
    author: "Emma Davis",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "Sustainability",
    image: "compost bin with organic waste and finished compost",
    featured: false,
  },
  {
    id: 4,
    title: "Seasonal Gardening Guide: What to Plant This Month",
    excerpt:
      "Stay ahead of the seasons with our monthly planting guide. Discover which plants to start, transplant, and harvest for optimal garden success.",
    author: "David Wilson",
    date: "March 8, 2024",
    readTime: "7 min read",
    category: "Seasonal Tips",
    image: "seasonal garden with spring flowers and vegetables",
    featured: false,
  },
  {
    id: 5,
    title: "10 Must-Have Tools for Every Home Gardener",
    excerpt:
      "Build your gardening toolkit with these essential tools that will make plant care easier and more enjoyable. From basics to specialized equipment.",
    author: "Lisa Johnson",
    date: "March 5, 2024",
    readTime: "4 min read",
    category: "Tools & Equipment",
    image: "collection of gardening tools arranged on wooden table",
    featured: false,
  },
  {
    id: 6,
    title: "The Science of Plant Propagation: Grow More for Less",
    excerpt:
      "Master the art of plant propagation and multiply your plant collection without breaking the bank. Learn cutting, division, and seed starting techniques.",
    author: "Dr. Rachel Green",
    date: "March 3, 2024",
    readTime: "10 min read",
    category: "Advanced Tips",
    image: "plant cuttings in water and soil propagation setup",
    featured: false,
  },
  {
    id: 7,
    title: "Creating a Zen Garden: Plants for Peace and Tranquility",
    excerpt:
      "Transform your space into a peaceful retreat with carefully selected plants that promote relaxation and mindfulness. Design tips included.",
    author: "Anna Martinez",
    date: "February 28, 2024",
    readTime: "6 min read",
    category: "Design",
    image: "peaceful zen garden with bamboo and meditation stones",
    featured: false,
  },
  {
    id: 8,
    title: "Common Plant Problems and How to Fix Them",
    excerpt:
      "Yellow leaves? Brown tips? Drooping stems? Learn to diagnose and treat the most common plant issues that every gardener encounters.",
    author: "Tom Rodriguez",
    date: "February 25, 2024",
    readTime: "9 min read",
    category: "Plant Care",
    image: "before and after photos of plant health recovery",
    featured: false,
  },
]

const categories = [
  "All",
  "Beginner Tips",
  "Plant Care",
  "Seasonal Tips",
  "Sustainability",
  "Tools & Equipment",
  "Advanced Tips",
  "Design",
]

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("newest")

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      case "popular":
        return a.featured ? -1 : 1
      case "shortest":
        return Number.parseInt(a.readTime) - Number.parseInt(b.readTime)
      case "longest":
        return Number.parseInt(b.readTime) - Number.parseInt(a.readTime)
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime()
    }
  })

  const featuredPosts = blogPosts.filter((post) => post.featured)

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Plant Care & Gardening Blog</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover expert tips, seasonal guides, and inspiring stories to help your garden flourish. From beginner
            basics to advanced techniques, grow your knowledge with us.
          </p>
        </div>

        {/* Featured Posts */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Articles</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Card
                key={post.id}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-green-100 hover:border-green-300 overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={`/abstract-geometric-shapes.png?height=400&width=600&query=${post.image}`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-3">
                    <Badge className="bg-green-100 text-green-700">{post.category}</Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="h-4 w-4 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{post.author}</span>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{post.date}</span>
                    </div>
                    <Button variant="ghost" className="text-green-600 hover:text-green-700 hover:bg-green-50 p-0">
                      Read More
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search articles, tips, and guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 border-green-200 focus:border-green-500 focus:ring-green-500 h-12"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48 border-green-200 focus:border-green-500 focus:ring-green-500 h-12">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 border-green-200 focus:border-green-500 focus:ring-green-500 h-12">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="shortest">Shortest Read</SelectItem>
                <SelectItem value="longest">Longest Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            Showing {sortedPosts.length} of {blogPosts.length} articles
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {sortedPosts.map((post) => (
            <Card
              key={post.id}
              className="group hover:shadow-xl transition-all duration-300 cursor-pointer border-green-100 hover:border-green-300 overflow-hidden"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={`/abstract-geometric-shapes.png?height=300&width=400&query=${post.image}`}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center space-x-4 mb-3">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    {post.category}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {post.readTime}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                    <span>•</span>
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700 hover:bg-green-50">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {sortedPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-green-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search terms or filters</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("All")
              }}
              className="bg-green-500 hover:bg-green-600 text-white"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Newsletter Signup */}
        <section className="bg-green-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Never Miss a Growing Tip</h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Get weekly plant care tips, seasonal guides, and exclusive gardening insights delivered straight to your
            inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white text-gray-900 border-0 focus:ring-2 focus:ring-white"
            />
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-semibold px-8">Subscribe</Button>
          </div>
          <p className="text-green-100 text-sm mt-4">Join 10,000+ plant lovers • Unsubscribe anytime</p>
        </section>
      </div>
    </div>
  )
}
