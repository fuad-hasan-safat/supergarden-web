import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Leaf, Truck, Shield, Heart, Facebook, Twitter, Instagram, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section */}
      <section className="bg-green-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-white">Join Our Garden Family</h2>
              <p className="text-xl text-green-100">
                Get weekly plant care tips, seasonal guides, and exclusive offers delivered to your inbox
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 bg-white text-gray-900 border-0 focus:ring-2 focus:ring-white"
              />
              <Button className="bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-semibold px-8">
                Subscribe
              </Button>
            </div>

            <p className="text-green-100 text-sm">Join 10,000+ plant lovers • Unsubscribe anytime</p>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-green-500 p-2 rounded-lg">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold">GreenNest</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Bringing nature closer to home with sustainable, eco-friendly gardening solutions. Your green journey
                starts here.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-green-600">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-green-600">
                  <Twitter className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-green-600">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-green-600">
                  <Mail className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Quick Links</h3>
              <div className="space-y-2">
                <a href="/shop" className="block text-gray-400 hover:text-white transition-colors">
                  Shop All
                </a>
                <a
                  href="/shop?category=Indoor+Plants"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Indoor Plants
                </a>
                <a
                  href="/shop?category=Outdoor+Plants"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Outdoor Plants
                </a>
                <a href="/blog" className="block text-gray-400 hover:text-white transition-colors">
                  Plant Care Blog
                </a>
                <a href="/about" className="block text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </div>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Customer Care</h3>
              <div className="space-y-2">
                <a href="/contact" className="block text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </a>
                <a href="/shipping" className="block text-gray-400 hover:text-white transition-colors">
                  Shipping Info
                </a>
                <a href="/returns" className="block text-gray-400 hover:text-white transition-colors">
                  Returns & Exchanges
                </a>
                <a href="/plant-guarantee" className="block text-gray-400 hover:text-white transition-colors">
                  Plant Guarantee
                </a>
                <a href="/faq" className="block text-gray-400 hover:text-white transition-colors">
                  FAQ
                </a>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Why Choose GreenNest</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">30-Day Plant Guarantee</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">Free Shipping Over $50</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">Expert Plant Care Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Leaf className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-400 text-sm">Sustainably Sourced</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">
                © 2024 GreenNest. All rights reserved. Made with care for plant lovers everywhere.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
                <a href="/cookies" className="text-gray-400 hover:text-white transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
