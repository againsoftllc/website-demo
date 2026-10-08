"use client";

import Link from "next/link";
import { useState } from "react";
import { FAQ } from "@/lib/data";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="wrap sec about">
      <article className="seo">
        <span className="eyebrow" style={{ color: "var(--red)" }}>About us</span>
        <div className={expanded ? "" : "clip"} id="clip">
          {/* the home page's one H1 (the previous shop's home had one too) */}
          <h1>Ultra Technology is the Best Computer Retailer Shop in Bangladesh</h1>
          <p>Ultra Technology is a computer retailer at ECS Computer City, Multiplan Center, Dhaka. We sell genuine <a>laptops</a>, <a>desktop PCs</a> and <a>PC components</a> — <a>AMD Ryzen</a> and <a>Intel</a> processors, <a>graphics cards</a>, <a>motherboards</a>, <a>RAM</a>, <a>SSD</a>, <a>monitors</a> and <a>UPS</a> — with official warranty and competitive prices.</p>
          <h3>Build a custom PC in Bangladesh</h3>
          <p>Our <Link href="/pc-builder">PC Builder</Link> checks compatibility automatically. Our technicians assemble, test and deliver your PC — from budget office builds around ৳25,000 to RTX 50 series gaming rigs.</p>
          <h3>Payment, EMI &amp; delivery</h3>
          <p>Pay with bKash, Nagad, card or cash on delivery (inside Dhaka). 0% EMI on 29 banks. Delivery within 24 hours in Dhaka and nationwide by courier.</p>
        </div>
        <button className="btn btn-line" style={{ marginTop: "var(--s4)" }} onClick={() => setExpanded((e) => !e)}>
          {expanded ? "Show less" : "Read more"}
        </button>
      </article>
      <div className="faq">
        <div className="head" style={{ marginBottom: "var(--s5)" }}><div><span className="eyebrow">Help</span><h2>Frequently Asked Questions</h2></div></div>
        <div id="faq">
          {FAQ.map((q, i) => (
            <details key={i} open={i === 0}><summary>{q[0]}</summary><p>{q[1]}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
