import { Suspense } from "react";
import { client } from "@/lib/sanity";
import { postsQuery, categoriesQuery } from "@/lib/queries";
import BlogContent from "./blog-content";
import { Skeleton } from "@/components/ui/skeleton";

async function getPosts() {
  try {
    return await client.fetch(postsQuery);
  } catch (error) {
    console.error("Error fetching posts:", error);
    return [];
  }
}

async function getCategories() {
  try {
    return await client.fetch(categoriesQuery);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

function BlogSkeleton() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <Skeleton className="h-12 w-32 mx-auto" />
          <Skeleton className="h-6 w-96 mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-4">
              <Skeleton className="aspect-video w-full" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);

  return (
    <Suspense fallback={<BlogSkeleton />}>
      <BlogContent posts={posts} categories={categories} />
    </Suspense>
  );
}
