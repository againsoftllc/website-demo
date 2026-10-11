import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { blogLd } from "@/lib/schema";
import BlogList from "@/components/blog/BlogList";
import { blogPosts } from "@/lib/shop/api";

export const revalidate = 60;

export const metadata: Metadata = seo({
  alternates: { canonical: "/blog" },
  // the old shop's blog title
  title: { absolute: "ultratech Blog" },
  description: "PC building guides, buying advice and news from Ultra Technology, Bangladesh.",
});

export default async function BlogPage() {
  const posts = await blogPosts().catch(() => []);
  return (
    <>
      <JsonLd data={blogLd(posts)} />
      <BlogList posts={posts} />
    </>
  );
}
