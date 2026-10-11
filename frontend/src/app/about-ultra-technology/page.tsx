import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/schema";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = seo({
  alternates: { canonical: "/about-ultra-technology" },
  // the previous shop's title and description, word for word (no ranking change at launch)
  title: { absolute: "About Ultratech | Trusted Tech Retailer in Bangladesh" },
  description: "Ultratech is Bangladesh’s trusted tech store for PCs, gadgets & accessories. Best prices, top brands & fast delivery. Know more about us!",
});

const FACTS: [string, string][] = [
  ["Company", "Ultra Technology (Ultratech BD)"],
  ["Products", "2,000+ last generation products"],
  ["Trade License No", "TRAD/DSCC/3373542019"],
  ["Membership", "Bangladesh Computer Samity (BCS)"],
];

/* [big number or icon path, bold word, rest of the label] */
const HIGHLIGHTS: [string, string, string][] = [
  ["2,000+", "Products", "last generation"],
  ['<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7 .9l.6.6M2 9l4.3 4.3M22 9l-4-4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>', "Strategic", "brand alliances"],
  ['<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>', "Trade", "licensed · DSCC"],
  ['<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>', "BCS", "member"],
];

export default function AboutUltratechPage() {
  return (
    <div className="wrap info-page au-page">
      <JsonLd data={pageLd("/about-ultra-technology", "About Ultra Technology", metadata.description ?? undefined, "AboutPage")} />
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>About Ultratech</b></nav>

      <div className="au-logo">
        <Image className="logo-light" src="/ultra-technology-header-logo-2-250x83.png.webp" alt="Ultra Technology" width={250} height={83} priority unoptimized />
        <Image className="logo-dark" src="/logo-dark.png" alt="Ultra Technology" width={250} height={83} priority unoptimized />
      </div>

      <div className="au-body">
        <section className="au-sec">
          <div className="au-h"><span className="eyebrow">About Ultratech</span><h1>Welcome to <b>Ultra Technology</b></h1></div>
          <p className="au-lead">What you want? When you want? Where you want? Ultratech always try to give the best service there clients?</p>
          <p>
            Supported by strategic alliances with the main technological brands, Ultratech BD has become benchmarks in the market, expanding our offer
            to more than <b>2,000 last generation products</b>, which we maintain and renew day by day with the aim of transferring excellence, quality,
            and innovation to our clients. and avant-garde that Ultra Technology demands of ourselves in every step we take.
          </p>
        </section>

        <section className="au-facts" aria-labelledby="au-facts-h">
          <h2 id="au-facts-h">Key Facts</h2>
          <dl>{FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>

        <section className="au-stats" aria-label="Highlights">
          {HIGHLIGHTS.map(([top, bold, rest]) => (
            <div key={bold}>
              {top.startsWith("<") ? <svg viewBox="0 0 24 24" aria-hidden dangerouslySetInnerHTML={{ __html: top }} /> : <strong>{top}</strong>}
              <span><em>{bold}</em> {rest}</span>
            </div>
          ))}
        </section>

        <section className="au-sec">
          <div className="au-h"><span className="eyebrow">Membership</span><h2>Member of <b>BCS</b></h2></div>
          <div className="au-mem">
            <span className="au-mem-logo"><Image src="/bcs-logo-clean.png" alt="Bangladesh Computer Samity (BCS)" width={320} height={299} unoptimized /></span>
            <div>
              <b>Bangladesh Computer Samity (BCS)</b>
              <p>Ultra Technology is a concern Member of Bangladesh Computer Samity (BCS). Which is <em>THE ICT INDUSTRY ASSOCIATION OF BANGLADESH</em>.</p>
            </div>
          </div>
        </section>

        <div className="au-cta">
          <Link href="/contact-us" className="au-contact">
            <svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
