import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Code2, Users, Zap, Target, Github, Twitter, Linkedin } from "lucide-react"

const skills = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "JavaScript",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "GraphQL",
  "REST APIs",
  "Docker",
  "AWS",
  "Tailwind CSS",
  "Testing",
  "Performance Optimization",
  "Web Accessibility",
  "DevOps",
  "Microservices",
]

const values = [
  {
    icon: Code2,
    title: "Code Quality",
    description: "We believe in writing clean, maintainable code that stands the test of time.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Sharing knowledge and learning from the developer community drives us forward.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Building fast, efficient applications that provide excellent user experiences.",
  },
  {
    icon: Target,
    title: "Best Practices",
    description: "Following and promoting industry best practices and modern development patterns.",
  },
]

export default function AboutPage() {
  return (
    <div className="container px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">About DevLogix</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Empowering frontend developers with in-depth knowledge, practical tutorials, and modern development
            insights.
          </p>
        </div>

        {/* Mission */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-center">Our Mission</h2>
          <div className="bg-muted/30 rounded-lg p-8">
            <p className="text-lg leading-relaxed text-center">
              DevLogix is a comprehensive blog crafted for developers who want to master the entire technology stack.
              From building beautiful, responsive frontends with React and Next.js to creating robust APIs with Node.js,
              managing databases, and deploying applications to the cloud - we provide practical, hands-on guidance for
              modern full stack development. Every article is a deep dive from real-world experience in building
              production applications.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-center">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-0 bg-card/50 backdrop-blur">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Skills & Technologies */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Technologies We Cover</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="text-sm py-2 px-4">
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Author */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-center">Meet the Team</h2>
          <Card className="max-w-2xl mx-auto border-0 bg-card/50 backdrop-blur">
            <CardHeader className="text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code2 className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-2xl">The DevLogix Team</CardTitle>
              <CardDescription className="text-base">Frontend Development Specialists</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-center text-muted-foreground">
                We're a team of passionate full stack developers with years of experience building production
                applications. Our expertise spans across modern JavaScript frameworks, backend development, database
                design, cloud deployment, and developer tooling.
              </p>

              <div className="flex justify-center space-x-4">
                <Button variant="outline" size="sm" asChild className="btn-bounce bg-transparent">
                  <Link href="#">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild className="btn-bounce bg-transparent">
                  <Link href="#">
                    <Twitter className="mr-2 h-4 w-4" />
                    Twitter
                  </Link>
                </Button>
                <Button variant="outline" size="sm" asChild className="btn-bounce bg-transparent">
                  <Link href="#">
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* CTA */}
        <section className="text-center space-y-6 bg-muted/30 rounded-lg p-8">
          <h2 className="text-3xl font-bold">Join Our Community</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to level up your frontend development skills? Explore our articles, join the conversation, and become
            part of the DevLogix community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-glow">
              <Link href="/blog">Read Our Articles</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="btn-slide bg-transparent">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
