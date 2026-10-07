import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { blogLd } from "@/lib/schema";
import BlogList from "@/components/blog/BlogList";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Blog — PC Building Guides & Buying Advice",
  description: "PC building guides, buying advice and news from Ultra Technology, Bangladesh.",
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogLd(POSTS)} />
      <BlogList />
    </>
  );
}
