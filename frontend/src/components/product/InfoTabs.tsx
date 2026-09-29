"use client";

import { useState, type FormEvent } from "react";
import type { Review } from "@/lib/productInfo";

type Tab = "overview" | "specs" | "features" | "info" | "reviews" | "questions";
const TABS: [Tab, string][] = [["overview", "Overview"], ["specs", "Specifications"], ["features", "Features"], ["info", "Additional info"], ["reviews", "Reviews"], ["questions", "Questions"]];

export const Stars = ({ n, size = 14 }: { n: number; size?: number }) => (
  <span className="stars" style={{ ["--pct" as string]: `${(n / 5) * 100}%`, fontSize: size }} aria-label={`${n} out of 5 stars`}>★★★★★</span>
);

export default function InfoTabs({ name, overview, specs, features, info, reviews, avg, count }: {
  name: string; overview: string; specs: [string, string][]; features: string[]; info: [string, string][]; reviews: Review[]; avg: number; count: number;
}) {
  const [tab, setTab] = useState<Tab>("overview");
  const [mine, setMine] = useState<Review[]>([]);
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [qs, setQs] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const all = [...mine, ...reviews];
  const half = Math.ceil(specs.length / 2);

  const submitReview = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10 || !author.trim()) return;
    setMine([{ name: author.trim(), stars, text: text.trim(), date: new Date().toISOString().slice(0, 10), verified: false }, ...mine]);
    setText(""); setAuthor("");
  };

  return (
    <section className="pd-tabs">
      <div className="pd-tabbar" role="tablist">
        <div className="wrap">
          {TABS.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
              {l}{k === "reviews" && <span>{count + mine.length}</span>}{k === "questions" && qs.length > 0 && <span>{qs.length}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="wrap pd-tabbody">
        {tab === "overview" && (
          <div className="pd-ov">
            <p>{overview}</p>
            <ul className="pd-cols">
              {specs.map(([k, v], i) => <li key={k + i}>{k}: <b>{v}</b></li>)}
            </ul>
          </div>
        )}
        {tab === "specs" && (
          <div className="pd-specs">
            {[specs.slice(0, half), specs.slice(half)].map((col, c) => (
              <table key={c}><tbody>{col.map(([k, v], i) => <tr key={k + i}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
            ))}
          </div>
        )}
        {tab === "features" && <ul className="pd-features">{features.map((f) => <li key={f}>{f}</li>)}</ul>}
        {tab === "info" && (
          <div className="pd-specs one"><table><tbody>{info.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        )}
        {tab === "reviews" && (
          <div className="pd-reviews">
            <div className="pd-rsum">
              <b>{count ? avg.toFixed(1) : "–"}</b><Stars n={avg} size={20} /><span>{count ? `Based on ${count} reviews` : "No reviews yet"}</span>
              <form onSubmit={submitReview} className="pd-rform">
                <h4>Write a review</h4>
                <div className="pd-pick" role="radiogroup" aria-label="Your rating">
                  {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} role="radio" aria-checked={stars === n} className={n <= stars ? "on" : ""} onClick={() => setStars(n)}>★</button>)}
                </div>
                <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Your name" />
                <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder={`What did you think of the ${name.split(" ").slice(0, 3).join(" ")}? (10+ characters)`} />
                <button className="btn btn-red" disabled={text.trim().length < 10 || !author.trim()}>Post review</button>
              </form>
            </div>
            <ul className="pd-rlist">
              {all.length ? all.map((r, i) => (
                <li key={i}>
                  <div><b>{r.name}</b>{r.verified && <em>Verified purchase</em>}<time>{r.date}</time></div>
                  <Stars n={r.stars} /><p>{r.text}</p>
                </li>
              )) : <li className="na">Be the first to review this product.</li>}
            </ul>
          </div>
        )}
        {tab === "questions" && (
          <div className="pd-qa">
            <form onSubmit={(e) => { e.preventDefault(); if (q.trim().length > 5) { setQs([q.trim(), ...qs]); setQ(""); } }}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Have a question? Ask about compatibility, warranty, delivery…" />
              <button className="btn btn-red" disabled={q.trim().length < 6}>Ask</button>
            </form>
            <ul>
              {qs.map((x, i) => <li key={i}><b>Q: {x}</b><p>Awaiting answer from our team (usually within 24 hours).</p></li>)}
              <li><b>Q: Does this come with an official warranty?</b><p>A: Yes — every product we sell is genuine and covered by warranty, handled at our RMA center (Suite 1413, Multiplan Center).</p></li>
              <li><b>Q: Can I pay with EMI?</b><p>A: Yes, 0% EMI is available on credit cards of 29 banks for orders over ৳5,000.</p></li>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
