import type { Metadata } from "next";
import BlogList from "@/components/blog/BlogList";

export const metadata: Metadata = {
  title: "Blog — PC Building Guides & Buying Advice | Ultra Technology",
  description: "PC building guides, buying advice and news from Ultra Technology, Bangladesh.",
};

export default function BlogPage() {
  return <BlogList />;
}
