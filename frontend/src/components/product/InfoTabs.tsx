"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import type { Question, Review } from "@/lib/productInfo";
import type { Product, SpecGroup } from "@/lib/products";
import { useAuth } from "../auth/AuthProvider";
import RailNav from "../RailNav";
import ProductCard from "../shop/ProductCard";

type Tab = "specs" | "overview" | "reviews" | "questions" | "related";
const TABS: [Tab, string][] = [["specs", "Specifications"], ["overview", "Overview"], ["reviews", "Reviews"], ["questions", "Questions"], ["related", "Related Products"]];

export const Stars = ({ n, size = 14 }: { n: number; size?: number }) => (
  <span className="stars" style={{ ["--pct" as string]: `${(n / 5) * 100}%`, fontSize: size }} aria-label={`${n} out of 5 stars`}>★★★★★</span>
);

/** Shown to signed-out visitors above the review / question form, which stays disabled until they log in. */
function LoginNote({ what }: { what: string }) {
  const { openModal } = useAuth();
  return (
    <div className="pd-login" role="note">
      <svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
      <p>
        <b>Login required</b>
        You can&apos;t {what} without logging in. <button type="button" onClick={() => openModal("login")}>Log in</button> or <button type="button" onClick={() => openModal("register")}>Register</button>
      </p>
    </div>
  );
}

/** All product sections stacked open; the sticky bar jumps to one and follows the one being read. */
/** `specGroups` (real catalogue) shows the specification table in titled blocks; `overviewHtml` is the store's own description */
/** a review / question goes to the store's admin (AgainERP), which shows it once the team approves / answers it */
async function postToStore(slug: string, what: "reviews" | "qa", body: object): Promise<string | null> {
  try {
    const res = await fetch(`/api/v1/storefront/products/by-slug/${encodeURIComponent(slug)}/${what}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    if (res.ok) return null;
    const err = await res.json().catch(() => null);
    const detail = err?.detail;
    return typeof detail === "string" ? detail : "Couldn't send it — please try again.";
  } catch {
    return "Couldn't send it — check your connection and try again.";
  }
}

/** `slug`: a real catalogue product — reviews and questions are sent to the store (demo products keep them on the page) */
export default function InfoTabs({ slug, name, overview, overviewHtml, specs, specGroups, questions, faq = [], reviews, avg, count, related }: {
  slug?: string; name: string; overview: string; overviewHtml?: string; specs: [string, string][]; specGroups?: SpecGroup[];
  questions: Question[]; faq?: Question[]; reviews: Review[]; avg: number; count: number; related: Product[];
}) {
  const tabs = related.length ? TABS : TABS.filter(([k]) => k !== "related");
  const [tab, setTab] = useState<Tab>("specs");
  // while a click is smooth-scrolling, ignore the sections it passes on the way
  const jumping = useRef(0);
  const [mine, setMine] = useState<Review[]>([]);
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [qs, setQs] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [sending, setSending] = useState<"review" | "question" | null>(null);
  const [note, setNote] = useState<{ on: "review" | "question"; text: string; bad: boolean } | null>(null);
  const { user } = useAuth();
  const all = [...mine, ...reviews];

  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
      if (Date.now() < jumping.current) return;
      const first = TABS.find(([k]) => seen.get(`pd-${k}`));
      if (first) setTab(first[0]);
    }, { rootMargin: "-210px 0px -55% 0px" });
    TABS.forEach(([k]) => { const el = document.getElementById(`pd-${k}`); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const jump = (k: Tab) => (e: MouseEvent) => {
    e.preventDefault();
    setTab(k);
    jumping.current = Date.now() + 900;
    document.getElementById(`pd-${k}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#pd-${k}`);
  };
  const half = Math.ceil(specs.length / 2);

  const submitReview = async (e: FormEvent) => {
    e.preventDefault();
    const by = author.trim() || user?.name || "";
    if (!user || text.trim().length < 10 || !by || sending) return;
    setSending("review");
    const err = slug ? await postToStore(slug, "reviews", { customer_name: by, rating: stars, body: text.trim() }) : null;
    setSending(null);
    setNote({ on: "review", text: err ?? "Thanks! Your review was sent — it appears here once our team approves it.", bad: !!err });
    if (err) return;
    setMine([{ name: by, stars, text: text.trim(), date: new Date().toISOString().slice(0, 10), verified: false, pending: !!slug }, ...mine]);
    setText(""); setAuthor("");
  };

  const submitQuestion = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || q.trim().length < 10 || sending) return;
    setSending("question");
    const err = slug ? await postToStore(slug, "qa", { customer_name: user.name || "Customer", question: q.trim() }) : null;
    setSending(null);
    setNote({ on: "question", text: err ?? "Thanks! Your question was sent — our team answers within 24 hours.", bad: !!err });
    if (err) return;
    setQs([q.trim(), ...qs]);
    setQ("");
  };

  return (
    <section className="pd-tabs">
      <nav className="pd-tabbar" aria-label="Product details">
        <div className="wrap">
          {tabs.map(([k, l]) => (
            <a key={k} href={`#pd-${k}`} aria-current={tab === k ? "true" : undefined} className={tab === k ? "on" : ""} onClick={jump(k)}>
              {l}{k === "reviews" && <span>{count + mine.length}</span>}{k === "questions" && <span>{questions.length + qs.length}</span>}
            </a>
          ))}
        </div>
      </nav>
      <div className="wrap pd-tabbody">
        <section id="pd-specs" className="pd-sec">
          <h2 className="pd-sec-h">Specifications</h2>
          {specGroups?.length ? specGroups.map((g, gi) => {
            const mid = Math.ceil(g.rows.length / 2);
            return (
              <div key={`${gi}-${g.name}`} className="pd-specgrp">
                <h3 className="eyebrow">{g.name}</h3>
                <div className="pd-specs">
                  {[g.rows.slice(0, mid), g.rows.slice(mid)].map((col, c) => (
                    <table key={c}><tbody>{col.map(([k, v], i) => <tr key={k + i}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
                  ))}
                </div>
              </div>
            );
          }) : (
            <div className="pd-specs">
              {[specs.slice(0, half), specs.slice(half)].map((col, c) => (
                <table key={c}><tbody>{col.map(([k, v], i) => <tr key={k + i}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
              ))}
            </div>
          )}
          {/* low-key fine print: kept small and muted, but still readable */}
          <p className="pd-fine"><b>Disclaimer:</b> Product photos are for illustration only — the actual product may differ in colour, packaging or appearance. Specifications and features can change without notice from the manufacturer, so please confirm anything important with our team before you order. Prices, offers and stock are subject to change.</p>
        </section>
        <section id="pd-overview" className="pd-sec">
          <h2 className="pd-sec-h">Overview</h2>
          {/* the store's own description is HTML written in its admin */}
          {overviewHtml ? <div className="pd-ov" dangerouslySetInnerHTML={{ __html: overviewHtml }} /> : <div className="pd-ov"><p>{overview}</p></div>}
        </section>
        <section id="pd-reviews" className="pd-sec">
          <h2 className="pd-sec-h">Reviews <span>{count + mine.length}</span></h2>
          <div className="pd-reviews">
            <div className="pd-rsum">
              <b>{count ? avg.toFixed(1) : "–"}</b><Stars n={avg} size={20} /><span>{count ? `Based on ${count} reviews` : "No reviews yet"}</span>
              <form onSubmit={submitReview} className="pd-rform">
                <h4>Write a review</h4>
                {!user && <LoginNote what="write a review" />}
                <div className="pd-pick" role="radiogroup" aria-label="Your rating">
                  {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} role="radio" aria-checked={stars === n} className={n <= stars ? "on" : ""} onClick={() => setStars(n)} disabled={!user}>★</button>)}
                </div>
                <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder={user?.name || "Your name"} disabled={!user} />
                <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder={`What did you think of the ${name.split(" ").slice(0, 3).join(" ")}? (10+ characters)`} disabled={!user} />
                <button className="btn btn-red" disabled={!user || text.trim().length < 10 || !(author.trim() || user?.name) || !!sending}>
                  {sending === "review" ? "Sending…" : "Post review"}
                </button>
                {note?.on === "review" && <p className={`pd-rmsg ${note.bad ? "bad" : ""}`} role="status">{note.text}</p>}
              </form>
            </div>
            <ul className="pd-rlist">
              {all.length ? all.map((r, i) => (
                <li key={i}>
                  <div><b>{r.name}</b>{r.verified && <em>Verified purchase</em>}{r.pending && <em className="pend">Pending approval</em>}<time>{r.date}</time></div>
                  <Stars n={r.stars} /><p>{r.text}</p>
                </li>
              )) : <li className="na">Be the first to review this product.</li>}
            </ul>
          </div>
        </section>
        <section id="pd-questions" className="pd-sec">
          <h2 className="pd-sec-h">Questions <span>{questions.length + qs.length}</span></h2>
          <div className="pd-qa">
            {!user && <LoginNote what="ask a question" />}
            <form onSubmit={submitQuestion}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Have a question? Ask about compatibility, warranty, delivery…" disabled={!user} />
              <button className="btn btn-red" disabled={!user || q.trim().length < 10 || !!sending}>{sending === "question" ? "Sending…" : "Ask"}</button>
            </form>
            {note?.on === "question" && <p className={`pd-rmsg ${note.bad ? "bad" : ""}`} role="status">{note.text}</p>}
            <ul>
              {qs.map((x, i) => <li key={i}><b>Q: {x}</b><p>Awaiting answer from our team (usually within 24 hours).</p></li>)}
              {questions.map((x, i) => <li key={`${i}-${x.q}`}><b>Q: {x.q}</b><p>A: {x.a}</p></li>)}
              {!questions.length && !qs.length && <li className="na">No questions yet — ask the first one.</li>}
            </ul>
            {faq.length > 0 && (
              <>
                <h4 className="pd-faq-h">Common questions</h4>
                <ul className="pd-faq">
                  {faq.map((x, i) => <li key={`${i}-${x.q}`}><b>Q: {x.q}</b><p>A: {x.a}</p></li>)}
                </ul>
              </>
            )}
          </div>
        </section>
        {related.length > 0 && (
          <section id="pd-related" className="pd-sec">
            <header className="pd-sec-h pd-rel-h"><h2>Related Products</h2><span>{related.length}</span><RailNav id="pd-related-rail" /></header>
            <div className="rail together" id="pd-related-rail">{related.map((x) => <ProductCard key={x.id} p={x} />)}</div>
          </section>
        )}
      </div>
    </section>
  );
}
