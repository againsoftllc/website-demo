import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/BlogList";
import PostCover from "@/components/blog/PostCover";
import ShareButton from "@/components/blog/ShareButton";
import RailNav from "@/components/RailNav";
import ProductCard from "@/components/shop/ProductCard";
import { POSTS, fmtDate, headingId, postBySlug } from "@/lib/blog";
import { rating } from "@/lib/productInfo";
import { PRODUCTS, catBySlug } from "@/lib/products";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = postBySlug.get((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, ...(post.cover ? { openGraph: { images: [post.cover] } } : {}) };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = postBySlug.get((await params).slug);
  if (!post) notFound();

  const toc = post.body.flatMap((b) => ("h" in b ? [b.h] : []));
  const shop = post.shop.flatMap((c) => PRODUCTS.filter((p) => p.cat === c && p.stock !== "Out of stock").sort((a, b) => rating(b).count - rating(a).count).slice(0, 3)).slice(0, 8);
  const more = POSTS.filter((p) => p.slug !== post.slug).sort((a, b) => +(b.tag === post.tag) - +(a.tag === post.tag)).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt,
    ...(post.cover ? { image: `https://www.ultratech.com.bd${post.cover}` } : {}),
    datePublished: post.date, author: { "@type": "Organization", name: post.author }, publisher: { "@type": "Organization", name: "Ultra Technology" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article className="wrap post-page">
        <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><b>{post.tag}</b></nav>
        <header className="post-head">
          <span className="post-meta"><em>{post.tag}</em>{fmtDate(post.date)} · {post.mins} min read</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="post-by">
            <span className="avatar">U</span><span><b>{post.author}</b><small>Ultra Technology, Dhaka</small></span>
            <ShareButton title={post.title} />
          </div>
        </header>
        <div className="post-hero"><PostCover post={post} big /></div>

        <div className="post-grid2">
          <aside className="post-toc">
            <span className="side-h">In this article</span>
            <ol>{toc.map((h) => <li key={h}><a href={`#${headingId(h)}`}>{h}</a></li>)}</ol>
            <div className="tc-help">
              <b>Need advice?</b>
              <p>Talk to our team at <a href="tel:+8801771833944">01771-833944</a> or plan it yourself in our <Link href="/pc-builder">PC Builder</Link>.</p>
            </div>
          </aside>
          <div className="post-body">
            {post.body.map((b, i) =>
              "h" in b ? <h2 key={i} id={headingId(b.h)}>{b.h}</h2>
              : "p" in b ? <p key={i}>{b.p}</p>
              : "ul" in b ? <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>
              : <aside key={i} className="post-tip"><b>Tip</b>{b.tip}</aside>
            )}
            <div className="post-cta">
              <span><b>Ready to shop?</b>Browse {post.shop.map((c) => catBySlug(c)?.name).join(", ")} with official warranty and 0% EMI.</span>
              <div>{post.shop.map((c) => <Link key={c} href={`/category/${c}`} className="btn btn-line">{catBySlug(c)?.name}</Link>)}</div>
            </div>
          </div>
        </div>
      </article>

      {shop.length > 0 && (
        <section className="wrap sec pd-rail">
          <div className="head"><div><span className="eyebrow">Shop this article</span><h2>Products mentioned</h2></div><RailNav id="post-shop" /></div>
          <div className="rail together" id="post-shop">{shop.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </section>
      )}

      <section className="wrap sec">
        <div className="head"><div><span className="eyebrow">Keep reading</span><h2>More from the blog</h2></div><Link href="/blog" className="more-link">All articles →</Link></div>
        <div className="post-grid">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
      </section>
    </>
  );
}
