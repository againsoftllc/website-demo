import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — Ultra Technology",
  description: "Ultra Technology (Ultratech BD) — genuine computers, laptops and PC components at ECS Computer City, Multiplan Center, Dhaka. Member of Bangladesh Computer Samity (BCS).",
};

const VALUES = [
  ["What you want", "2,000+ latest-generation products from the world's leading technology brands.", '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>'],
  ["When you want", "Delivery within 24 hours inside Dhaka and 2–3 working days nationwide.", '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'],
  ["Where you want", "Visit our showroom at Multiplan Center or order online from anywhere in Bangladesh.", '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'],
];

export default function AboutPage() {
  return (
    <div className="wrap info-page">
      <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><b>About Us</b></nav>

      <section className="ab-hero">
        <div className="auth-orb a" /><div className="auth-orb b" />
        <span className="eyebrow">About Ultra Technology</span>
        <h1>Welcome to <em>Ultra Technology</em></h1>
        <p className="ab-q">What you want? When you want? Where you want?<br />Ultratech always tries to give the best service to its clients.</p>
      </section>

      <section className="ab-values">
        {VALUES.map(([t, d, icon]) => (
          <div key={t}>
            <span className="ab-ic"><svg viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: icon }} /></span>
            <b>{t}?</b><p>{d}</p>
          </div>
        ))}
      </section>

      <section className="ab-story">
        <div>
          <span className="eyebrow">Who we are</span>
          <h2>A benchmark in the market, built on trusted brands.</h2>
        </div>
        <div>
          <p>Supported by strategic alliances with the main technological brands, Ultratech BD has become a benchmark in the market, expanding our offer to more than <b>2,000 last-generation products</b>, which we maintain and renew day by day with the aim of transferring excellence, quality and innovation to our clients.</p>
          <p>That same avant-garde standard is what Ultra Technology demands of itself in every step we take.</p>
          <div className="ab-stats">
            <div><b>2,000+</b><span>Latest-generation products</span></div>
            <div><b>0% EMI</b><span>On 29 banks</span></div>
            <div><b>Own RMA</b><span>Service &amp; warranty center</span></div>
          </div>
        </div>
      </section>

      <section className="ab-creds">
        <div className="ab-cred">
          <span className="ab-ic"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9h10M7 13h6" /></svg></span>
          <span className="eyebrow">Trade License</span>
          <b className="mono">TRAD/DSCC/3373542019</b>
          <p>Registered with Dhaka South City Corporation.</p>
        </div>
        <div className="ab-cred">
          <span className="ab-ic green"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6" /><path d="M8.2 13.2 7 22l5-3 5 3-1.2-8.8" /></svg></span>
          <span className="eyebrow">Membership</span>
          <b>Bangladesh Computer Samity (BCS)</b>
          <p>Ultra Technology is a member concern of Bangladesh Computer Samity (BCS) — <em>the ICT industry association of Bangladesh</em>.</p>
        </div>
      </section>

      <section className="ab-visit">
        <div>
          <span className="eyebrow">Visit us</span>
          <h2>Come see us at Multiplan Center</h2>
          <p><b>Showroom:</b> Shop #511-512, Level 5, ECS Computer City, Multiplan Center, New Elephant Road, Dhaka-1205</p>
          <p><b>RMA &amp; Service Center:</b> Suite 1413, Level 14, Multiplan Center, Dhaka-1205</p>
          <p><b>Hours:</b> Wednesday – Monday, 10:00 – 20:00 · Tuesday closed · Online orders 24/7</p>
        </div>
        <div className="ab-visit-btns">
          <a href="tel:+8801771833944" className="btn btn-red">Call 01771-833944</a>
          <Link href="/category/all" className="btn btn-line">Shop products</Link>
          <Link href="/pc-builder" className="btn btn-line">Build a PC</Link>
        </div>
      </section>
    </div>
  );
}
