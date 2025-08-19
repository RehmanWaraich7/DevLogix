"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Clock, User, Filter, BookOpen } from "lucide-react";
import { urlFor } from "@/lib/sanity";

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  mainImage?: {
    asset: { _id: string; url: string };
    alt?: string;
  };
  categories?: Array<{ _id: string; title: string }>;
  author?: {
    name: string;
    slug: string;
    image?: {
      asset: { _id: string; url: string };
    };
  };
  estimatedReadingTime?: number;
}

interface Category {
  _id: string;
  title: string;
  slug: string;
}

interface BlogContentProps {
  posts: BlogPost[];
  categories: Category[];
}

export default function BlogContent({ posts, categories }: BlogContentProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Create category options including "All"
  const categoryOptions = useMemo(() => {
    return ["All", ...categories.map((cat) => cat.title)];
  }, [categories]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.categories?.some((cat) =>
          cat.title.toLowerCase().includes(searchTerm.toLowerCase())
        ) ||
        post.author?.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        post.categories?.some((cat) => cat.title === selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, posts]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        <div className="space-y-16">
          {/* Enhanced Header */}
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent leading-tight">
                Articles
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full"></div>
            </div>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
              I share practical, in‑depth guides on modern development — from
              React and Next.js to backend architecture, performance, and
              deployment — focused on helping you ship with confidence.
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4" />
                <span>{posts.length} Articles</span>
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4" />
                <span>{categories.length} Categories</span>
              </div>
            </div>
          </div>

          {/* Enhanced Search and Filters */}
          <div className="space-y-8">
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles, topics, or authors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-3 text-lg border-2 rounded-xl focus:ring-2 focus:ring-primary/20 transition-all duration-200"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {categoryOptions.map((category) => {
                const postCount =
                  category === "All"
                    ? posts.length
                    : posts.filter((post) =>
                        post.categories?.some((cat) => cat.title === category)
                      ).length;

                return (
                  <Button
                    key={category}
                    variant={
                      selectedCategory === category ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full transition-all duration-200 ${
                      selectedCategory === category
                        ? "shadow-lg shadow-primary/25 scale-105"
                        : "hover:scale-105 hover:shadow-md"
                    }`}
                  >
                    {category} ({postCount})
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Results Count */}
          <div className="text-center">
            <p className="text-lg text-muted-foreground">
              {filteredPosts.length === posts.length ? (
                <>
                  Showing all{" "}
                  <span className="font-semibold text-foreground">
                    {posts.length}
                  </span>{" "}
                  articles
                </>
              ) : (
                <>
                  Found{" "}
                  <span className="font-semibold text-foreground">
                    {filteredPosts.length}
                  </span>{" "}
                  article
                  {filteredPosts.length !== 1 ? "s" : ""}
                </>
              )}
            </p>
          </div>

          {/* Enhanced Blog Posts Grid - Using document ID in links */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Card
                key={post._id}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-card/80 backdrop-blur-sm hover:bg-card/90 hover:-translate-y-2"
              >
                <div className="aspect-video relative overflow-hidden rounded-t-lg">
                  <Image
                    src={
                      post.mainImage
                        ? urlFor(post.mainImage).width(600).height(400).url()
                        : "/placeholder.svg?height=400&width=600"
                    }
                    alt={post.mainImage?.alt || post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <CardHeader className="space-y-4 p-6">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(post.publishedAt)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{post.estimatedReadingTime || 5} min read</span>
                    </div>
                  </div>

                  {post.categories && post.categories.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {post.categories.slice(0, 3).map((category) => (
                        <Badge
                          key={category._id}
                          variant="secondary"
                          className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                        >
                          {category.title}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <CardTitle className="group-hover:text-primary transition-colors duration-200 text-xl leading-tight">
                    {/* Using document ID instead of slug */}
                    <Link
                      href={`/blog/${post._id}`}
                      className="hover:underline decoration-2 underline-offset-4"
                    >
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>

                <CardContent className="px-6 pb-6">
                  <CardDescription className="text-base leading-relaxed mb-6 text-muted-foreground">
                    {post.excerpt || `${post.title.substring(0, 120)}...`}
                  </CardDescription>

                  <div className="flex items-center justify-between">
                    {post.author && (
                      <div className="flex items-center space-x-3">
                        {post.author.image && (
                          <Image
                            src={
                              urlFor(post.author.image)
                                .width(32)
                                .height(32)
                                .url() || "/placeholder.svg"
                            }
                            alt={post.author.name}
                            width={32}
                            height={32}
                            className="rounded-full ring-2 ring-background"
                          />
                        )}
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <User className="h-4 w-4" />
                          <span className="font-medium">
                            {post.author.name}
                          </span>
                        </div>
                      </div>
                    )}

                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="hover:bg-primary/10 hover:text-primary transition-all duration-200 group/btn"
                    >
                      {/* Using document ID instead of slug */}
                      <Link href={`/blog/${post._id}`}>
                        Read More
                        <span className="ml-1 group-hover/btn:translate-x-1 transition-transform duration-200">
                          →
                        </span>
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Enhanced No Results */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-16 space-y-6">
              <div className="w-24 h-24 mx-auto bg-muted/50 rounded-full flex items-center justify-center">
                <Search className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">No articles found</h3>
                <p className="text-lg text-muted-foreground">
                  Try adjusting your search terms or browse all categories.
                </p>
              </div>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All");
                }}
                className="px-8 py-3 rounded-full hover:scale-105 transition-all duration-200"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
