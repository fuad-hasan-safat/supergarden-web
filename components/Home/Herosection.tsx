import React from 'react'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Star } from 'lucide-react'

export default function Herosection() {
  return (
    <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">New Season Collection</Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  <span className="text-green-600">Grow Happiness,</span>
                  <br />
                  One Plant at a Time
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  Bring nature closer to home with our curated collection of plants, tools, and gardening essentials.
                  Your green journey starts here.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-lg">
                  <a href="/shop">Discover Your Next Plant Companion</a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-green-500 text-green-600 hover:bg-green-50 px-8 py-3 rounded-full text-lg bg-transparent"
                >
                  <a href="/shop?featured=true">Shop Seasonal Picks</a>
                </Button>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-8 shadow-2xl">
                <img
                  src="/beautiful-indoor-plants-in-modern-home-setting-wit.png"
                  alt="Beautiful indoor plants in modern home setting"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-semibold shadow-lg animate-bounce">
                30% Off
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">4.9/5</span>
                  <span className="text-gray-500 text-sm">2.5k reviews</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>  )
}
