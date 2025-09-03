"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, Share2, Heart, ArrowLeft, ArrowRight, Facebook, Twitter, Linkedin } from "lucide-react"

// Mock blog post data - in real app this would come from API/CMS
const blogPost = {
  id: 1,
  title: "Top 5 Easy-to-Care Plants for Beginners",
  subtitle: "Starting your plant journey with confidence",
  author: "Sarah Green",
  authorBio:
    "Plant enthusiast and horticulturist with over 10 years of experience helping beginners grow their green thumbs.",
  date: "March 15, 2024",
  readTime: "5 min read",
  category: "Beginner Tips",
  image: "collection of easy care plants including snake plant and pothos",
  content: `
    <p>Starting your plant journey can feel overwhelming with so many beautiful options available. The key to success as a new plant parent is choosing varieties that are forgiving, resilient, and don't require constant attention. These five plants are perfect for beginners and will help you build confidence while bringing natural beauty to your home.</p>

    <h2>1. Snake Plant (Sansevieria trifasciata)</h2>
    <p>The snake plant is virtually indestructible and perfect for busy lifestyles. With its striking upright leaves and air-purifying qualities, it's both functional and beautiful.</p>
    
    <h3>Why it's perfect for beginners:</h3>
    <ul>
      <li>Tolerates low light conditions</li>
      <li>Requires watering only every 2-3 weeks</li>
      <li>Purifies air naturally</li>
      <li>Grows slowly, so no frequent repotting needed</li>
    </ul>

    <h2>2. Pothos (Epipremnum aureum)</h2>
    <p>Known as "devil's ivy," pothos is incredibly adaptable and grows quickly, giving you immediate satisfaction. Its trailing vines look beautiful in hanging baskets or climbing up moss poles.</p>

    <h3>Care tips:</h3>
    <ul>
      <li>Water when top inch of soil feels dry</li>
      <li>Thrives in bright, indirect light but tolerates low light</li>
      <li>Easy to propagate in water</li>
      <li>Trim regularly to maintain shape</li>
    </ul>

    <h2>3. ZZ Plant (Zamioculcas zamiifolia)</h2>
    <p>The ZZ plant is drought-tolerant and can survive in almost any lighting condition. Its glossy, dark green leaves add a modern touch to any space.</p>

    <h2>4. Peace Lily (Spathiphyllum)</h2>
    <p>Peace lilies are excellent communicators - they'll droop when thirsty and perk up after watering. Their elegant white flowers make them a favorite among beginners.</p>

    <h2>5. Rubber Plant (Ficus elastica)</h2>
    <p>With its large, glossy leaves, the rubber plant makes a stunning statement piece. It's forgiving of occasional neglect and can grow quite large over time.</p>

    <h2>General Tips for Plant Success</h2>
    <p>Remember these key principles as you start your plant journey:</p>
    <ul>
      <li><strong>Start small:</strong> Begin with 1-2 plants to learn their needs</li>
      <li><strong>Observe daily:</strong> Check your plants regularly for changes</li>
      <li><strong>Less is more:</strong> Overwatering kills more plants than underwatering</li>
      <li><strong>Be patient:</strong> Plants grow slowly - enjoy the process</li>
    </ul>

    <p>These five plants will give you the confidence to expand your collection and develop your green thumb. Remember, every expert was once a beginner, and every plant parent has learned through experience. Start with these reliable varieties, and you'll be amazed at how quickly you develop your plant care skills.</p>
  `,
  tags: ["beginner", "houseplants", "plant care", "indoor gardening"],
  relatedPosts: [
    {
      id: 2,
      title: "How to Keep Your Indoor Plants Healthy Year-Round",
      image: "healthy indoor plants in bright living room setting",
    },
    {
      id: 3,
      title: "Common Plant Problems and How to Fix Them",
      image: "before and after photos of plant health recovery",
    },
  ],
}

export default function BlogPostPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back to Blog */}
        <Button variant="ghost" className="mb-8 text-green-600 hover:text-green-700 hover:bg-green-50">
          <ArrowLeft className="h-4 w-4 mr-2" />
          <Link href="/blog">Back to Blog</Link>
        </Button>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Badge className="bg-green-100 text-green-700">{blogPost.category}</Badge>
            <div className="flex items-center text-sm text-gray-500 space-x-4">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                {blogPost.date}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {blogPost.readTime}
              </div>
            </div>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">{blogPost.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{blogPost.subtitle}</p>

          {/* Author & Social */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-green-100 text-green-700 text-lg">
                  {blogPost.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-gray-900">{blogPost.author}</p>
                <p className="text-sm text-gray-600">Plant Care Expert</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="icon" className="border-green-200 hover:bg-green-50 bg-transparent">
                <Heart className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="border-green-200 hover:bg-green-50 bg-transparent">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="aspect-video mb-8 overflow-hidden rounded-2xl relative">
          <Image
            src="/abstract-geometric-shapes.png"
            alt={blogPost.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
          />
        </div>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <div
            className="text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: blogPost.content
                .replace(/<h2>/g, '<h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">')
                .replace(/<h3>/g, '<h3 class="text-xl font-semibold text-gray-900 mt-6 mb-3">')
                .replace(/<ul>/g, '<ul class="list-disc list-inside space-y-2 mb-6">')
                .replace(/<li>/g, '<li class="text-gray-700">')
                .replace(/<p>/g, '<p class="mb-6 text-gray-700 leading-relaxed">'),
            }}
          />
        </div>

        {/* Tags */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {blogPost.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="bg-green-50 text-green-700 border-green-200">
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        <Separator className="mb-8 bg-green-100" />

        {/* Author Bio */}
        <Card className="mb-8 border-green-100 bg-green-50">
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-green-100 text-green-700 text-xl">
                  {blogPost.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">About {blogPost.author}</h3>
                <p className="text-gray-700 mb-4">{blogPost.authorBio}</p>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="border-green-200 hover:bg-green-100 bg-transparent">
                    <Twitter className="h-4 w-4 mr-2" />
                    Follow
                  </Button>
                  <Button variant="outline" size="sm" className="border-green-200 hover:bg-green-100 bg-transparent">
                    <Linkedin className="h-4 w-4 mr-2" />
                    Connect
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Share Article */}
        <Card className="mb-8 border-green-100">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Share This Article</h3>
            <div className="flex space-x-4">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Facebook className="h-4 w-4 mr-2" />
                Facebook
              </Button>
              <Button className="bg-blue-400 hover:bg-blue-500 text-white">
                <Twitter className="h-4 w-4 mr-2" />
                Twitter
              </Button>
              <Button className="bg-blue-700 hover:bg-blue-800 text-white">
                <Linkedin className="h-4 w-4 mr-2" />
                LinkedIn
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Related Posts */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {blogPost.relatedPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`} prefetch={true}>
                <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-green-100 hover:border-green-300">
                  <div className="aspect-video overflow-hidden rounded-t-lg relative">
                    <Image
                      src="/abstract-geometric-shapes.png"
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                      {post.title}
                    </h3>
                    <Button variant="ghost" className="mt-2 text-green-600 hover:text-green-700 hover:bg-green-50 p-0">
                      Read Article
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}
