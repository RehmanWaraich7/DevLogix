import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Calendar,
  Clock,
  User,
  Code2,
  Database,
  Server,
  Globe,
  Zap,
  Users,
  Target,
  BookOpen,
} from "lucide-react"

// Sample blog data
const featuredPosts = [
  {
    id: 1,
    title: "Building Scalable Full Stack Applications with Next.js and Node.js",
    description:
      "Learn how to structure large full stack applications using Next.js frontend with Node.js backend for better maintainability and performance.",
    category: "Full Stack",
    tags: ["Next.js", "Node.js", "Architecture"],
    publishDate: "2024-01-15",
    readTime: "12 min read",
    author: "Alex Chen",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 2,
    title: "Complete Guide to Modern Database Design with PostgreSQL",
    description:
      "Master database design patterns, optimization techniques, and best practices for building robust data layers in modern applications.",
    category: "Database",
    tags: ["PostgreSQL", "Database", "Performance"],
    publishDate: "2024-01-10",
    readTime: "15 min read",
    author: "Sarah Johnson",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: 3,
    title: "Advanced TypeScript Patterns for Full Stack Developers",
    description:
      "Master advanced TypeScript patterns that will make your full stack code more type-safe and maintainable across frontend and backend.",
    category: "TypeScript",
    tags: ["TypeScript", "Full Stack", "Patterns"],
    publishDate: "2024-01-05",
    readTime: "10 min read",
    author: "Mike Rodriguez",
    image: "/placeholder.svg?height=200&width=400",
  },
]

const aboutFeatures = [
  {
    icon: Code2,
    title: "Frontend Excellence",
    description: "Master React, Next.js, and modern frontend frameworks with practical tutorials and best practices.",
  },
  {
    icon: Server,
    title: "Backend Mastery",
    description: "Learn Node.js, Express, databases, and API design to build robust server-side applications.",
  },
  {
    icon: Database,
    title: "Database Design",
    description: "Understand database architecture, optimization, and modern data management techniques.",
  },
  {
    icon: Globe,
    title: "DevOps & Deployment",
    description: "Deploy applications with confidence using modern DevOps practices and cloud platforms.",
  },
]

const stats = [
  { number: "50+", label: "In-depth Articles" },
  { number: "10K+", label: "Developers Helped" },
  { number: "5+", label: "Years Experience" },
  { number: "100%", label: "Practical Content" },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>

        <div className="container px-4 py-32 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-scale-in">
                <Zap className="w-4 h-4 mr-2" />
                Full Stack Development Hub
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                Mastering <span className="gradient-text animate-glow">Full Stack</span>
                <br />
                Development
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Your comprehensive resource for modern full stack development. From React frontends to Node.js backends,
                databases to deployment - we cover it all with practical, hands-on tutorials.
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in"
              style={{ animationDelay: "0.3s" }}
            >
              <Button asChild size="lg" className="text-lg px-8 py-6 btn-modern btn-glow group">
                <Link href="/blog">
                  Explore Articles
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 glass-effect btn-slide bg-transparent"
              >
                <Link href="/about">Learn More</Link>
              </Button>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary">{stat.number}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About DevLogix Section - Redesigned */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-purple-500/5" />

        <div className="container px-4 relative z-10">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Header */}
            <div className="text-center space-y-6 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <BookOpen className="w-4 h-4 mr-2" />
                About DevLogix
              </div>
              <h2 className="text-3xl md:text-5xl font-bold">
                Your Full Stack Development
                <span className="gradient-text block">Learning Companion</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                DevLogix is crafted for developers who want to master the entire stack. From crafting beautiful user
                interfaces to building robust APIs, managing databases, and deploying applications - we provide
                comprehensive, practical guidance for modern full stack development.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {aboutFeatures.map((feature, index) => (
                <Card
                  key={index}
                  className="group hover-lift glass-effect border-0 text-center animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <feature.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Mission Statement */}
            <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-purple-500/10 rounded-2xl p-8 md:p-12 text-center animate-fade-in">
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex justify-center">
                  <Target className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold">Our Mission</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We believe in learning by doing. Every tutorial, guide, and article is built from real-world
                  experience, tested in production environments, and designed to help you build better applications.
                  Whether you're starting your full stack journey or looking to level up your skills, DevLogix provides
                  the practical knowledge you need.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  {["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "AWS"].map(
                    (tech) => (
                      <Badge key={tech} variant="secondary" className="px-3 py-1">
                        {tech}
                      </Badge>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-24">
        <div className="container px-4">
          <div className="space-y-12">
            <div className="text-center space-y-4 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold">Latest Insights</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Stay updated with the latest trends and best practices in full stack development
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, index) => (
                <Card
                  key={post.id}
                  className="group hover-lift glass-effect border-0 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">
                      <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed mb-4 line-clamp-3">
                      {post.description}
                    </CardDescription>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                      <Button asChild variant="ghost" size="sm" className="group/btn">
                        <Link href={`/blog/${post.id}`}>
                          Read More
                          <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center animate-fade-in">
              <Button asChild size="lg" variant="outline" className="btn-modern bg-transparent">
                <Link href="/blog">
                  View All Articles <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-purple-500/5" />

        <div className="container px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Users className="w-4 h-4 mr-2" />
                Join Our Community
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Stay in the Loop</h2>
              <p className="text-lg text-muted-foreground">
                Get the latest full stack development tutorials, insights, and best practices delivered straight to your
                inbox.
              </p>
            </div>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-scale-in">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 glass-effect border-primary/20 focus:border-primary"
                required
              />
              <Button type="submit" className="sm:w-auto btn-glow">
                Subscribe
              </Button>
            </form>

            <p className="text-sm text-muted-foreground">
              No spam, unsubscribe at any time. We respect your privacy and deliver quality content.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
