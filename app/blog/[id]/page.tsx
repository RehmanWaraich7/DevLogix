import { Suspense } from "react";
import { client } from "@/lib/sanity";
import { postByIdQuery } from "@/lib/queries";
import { notFound } from "next/navigation";
import BlogPostContent from "./blog-post-content";
import { Skeleton } from "@/components/ui/skeleton";
import { urlFor } from "@/lib/sanity";

async function getPost(id: string) {
  try {
    console.log("Fetching post with ID:", id);
    const post = await client.fetch(postByIdQuery, { id });
    console.log("Post fetched:", post ? "Success" : "Not found");
    return post;
  } catch (error) {
    console.error("Error fetching post:", error);
    return null;
  }
}

function BlogPostSkeleton() {
  return (
    <article className="container px-4 py-12 max-w-4xl mx-auto">
      <div className="space-y-8">
        <Skeleton className="h-10 w-32" />
        <div className="space-y-6">
          <Skeleton className="aspect-video w-full" />
          <div className="space-y-4">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-6 w-3/4" />
            <div className="flex gap-4">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-5 w-24" />
            </div>
          </div>
        </div>
        <div className="space-y-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    </article>
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: { id: string };
}) {
  const post = await getPost(params.id);

  if (!post) {
    notFound();
  }

  return (
    <Suspense fallback={<BlogPostSkeleton />}>
      <BlogPostContent post={post} />
    </Suspense>
  );
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.mainImage
        ? [urlFor(post.mainImage).width(1200).height(630).url()]
        : [],
    },
  };
}
