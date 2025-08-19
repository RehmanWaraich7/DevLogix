"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  BookOpen,
  Tag,
} from "lucide-react";
import { urlFor } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";

interface BlogPost {
  _id: string;
  title: string;
  slug: string; // Updated to string
  publishedAt: string;
  excerpt?: string;
  mainImage?: {
    asset: { _id: string; url: string };
    alt?: string;
  };
  body: any[];
  categories?: Array<{ _id: string; title: string; slug: string }>; // Updated slug to string
  author?: {
    name: string;
    slug: string; // Updated to string
    bio?: any[];
    image?: {
      asset: { _id: string; url: string };
    };
  };
  estimatedReadingTime?: number;
}

// Portable Text components for rich text rendering
const portableTextComponents = {
  types: {
    image: ({ value }: any) => (
      <div className="my-8">
        <Image
          src={urlFor(value).width(800).height(600).url() || "/placeholder.svg"}
          alt={value.alt || "Blog image"}
          width={800}
          height={600}
          className="rounded-lg shadow-lg"
        />
        {value.caption && (
          <p className="text-sm text-muted-foreground text-center mt-2 italic">
            {value.caption}
          </p>
        )}
      </div>
    ),
    code: ({ value }: any) => (
      <pre className="bg-muted p-4 rounded-lg overflow-x-auto my-6">
        <code className="text-sm">{value.code}</code>
      </pre>
    ),
  },
  block: {
    h1: ({ children }: any) => (
      <h1 className="text-4xl font-bold mt-12 mb-6 text-foreground">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-3xl font-bold mt-10 mb-5 text-foreground">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-2xl font-bold mt-8 mb-4 text-foreground">
        {children}
      </h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="text-xl font-bold mt-6 mb-3 text-foreground">
        {children}
      </h4>
    ),
    normal: ({ children }: any) => (
      <p className="text-lg leading-relaxed mb-6 text-foreground">{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-primary pl-6 py-2 my-6 bg-muted/50 rounded-r-lg italic text-lg">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-inside space-y-2 mb-6 ml-4">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-inside space-y-2 mb-6 ml-4">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => (
      <li className="text-lg leading-relaxed">{children}</li>
    ),
    number: ({ children }: any) => (
      <li className="text-lg leading-relaxed">{children}</li>
    ),
  },
  marks: {
    strong: ({ children }: any) => (
      <strong className="font-bold text-foreground">{children}</strong>
    ),
    em: ({ children }: any) => <em className="italic">{children}</em>,
    code: ({ children }: any) => (
      <code className="bg-muted px-2 py-1 rounded text-sm font-mono text-primary">
        {children}
      </code>
    ),
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
      >
        {children}
      </a>
    ),
  },
};

export default function BlogPostContent({ post }: { post: BlogPost }) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/10">
      <article className="container px-4 py-12 max-w-4xl mx-auto">
        <div className="space-y-12">
          {/* Back Button */}
          <Button
            asChild
            variant="ghost"
            className="hover:bg-muted/50 transition-colors group"
          >
            <Link href="/blog">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Articles
            </Link>
          </Button>

          {/* Header */}
          <header className="space-y-8">
            {post.mainImage && (
              <div className="aspect-video relative overflow-hidden rounded-xl shadow-2xl">
                <Image
                  src={
                    urlFor(post.mainImage).width(1200).height(675).url() ||
                    "/placeholder.svg"
                  }
                  alt={post.mainImage.alt || post.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            )}

            <div className="space-y-6">
              {post.categories && post.categories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.categories.map((category) => (
                    <Badge
                      key={category._id}
                      variant="secondary"
                      className="px-3 py-1 text-sm bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                    >
                      <Tag className="mr-1 h-3 w-3" />
                      {category.title}
                    </Badge>
                  ))}
                </div>
              )}

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
                  {post.excerpt}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                {post.author && (
                  <div className="flex items-center space-x-3">
                    {post.author.image && (
                      <Image
                        src={
                          urlFor(post.author.image)
                            .width(40)
                            .height(40)
                            .url() || "/placeholder.svg"
                        }
                        alt={post.author.name}
                        width={40}
                        height={40}
                        className="rounded-full ring-2 ring-background shadow-md"
                      />
                    )}
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span className="font-medium">{post.author.name}</span>
                    </div>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(post.publishedAt)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.estimatedReadingTime || 5} min read</span>
                </div>
                <div className="flex items-center space-x-2">
                  <BookOpen className="h-4 w-4" />
                  <span>Article</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleShare}
                  className="hover:bg-primary/10 hover:text-primary transition-all duration-200 bg-transparent"
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>
          </header>

          <Separator className="my-12" />

          {/* Content */}
          <div className="prose prose-lg prose-gray dark:prose-invert max-w-none">
            <div className="text-foreground">
              <PortableText
                value={post.body}
                components={portableTextComponents}
              />
            </div>
          </div>

          <Separator className="my-12" />

          {/* Author Bio */}
          {post.author && (
            <Card className="bg-gradient-to-r from-muted/50 to-muted/30 border-0 shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    {post.author.image ? (
                      <Image
                        src={
                          urlFor(post.author.image)
                            .width(80)
                            .height(80)
                            .url() || "/placeholder.svg"
                        }
                        alt={post.author.name}
                        width={80}
                        height={80}
                        className="rounded-full ring-4 ring-background shadow-lg"
                      />
                    ) : (
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="h-10 w-10 text-primary" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-3">
                    <h3 className="text-2xl font-bold text-foreground">
                      {post.author.name}
                    </h3>
                    {post.author.bio && (
                      <div className="text-muted-foreground">
                        <PortableText value={post.author.bio} />
                      </div>
                    )}
                    <div className="pt-2">
                      <Link
                        href="/contact"
                        className="text-primary hover:underline underline-offset-4"
                      >
                        Have a question or want to collaborate? Let’s talk →
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center pt-12 border-t">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="hover:scale-105 transition-transform bg-transparent"
            >
              <Link href="/blog">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Articles
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="hover:scale-105 transition-transform"
            >
              <Link href="/blog">
                Browse More
                <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}
