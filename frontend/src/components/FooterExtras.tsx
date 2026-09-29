"use client";

import { useState, type FormEvent } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setState(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) ? "ok" : "bad");
  };

  return (
    <div className="f-cta">
      <div className="f-cta-txt">
        <span className="eyebrow">Deal alerts</span>
        <h3>Price drops &amp; flash deals, <em>before anyone else.</em></h3>
        <p>One email a week. No spam — unsubscribe anytime.</p>
      </div>
      {state === "ok" ? (
        <p className="f-cta-ok"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></svg>You&apos;re in! Watch your inbox for the next deal drop.</p>
      ) : (
        <form className={`f-cta-form ${state === "bad" ? "bad" : ""}`} onSubmit={submit} noValidate>
          <svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></svg>
          <input value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} placeholder="Your email address" aria-label="Email address" inputMode="email" />
          <button className="btn btn-red">Subscribe</button>
          {state === "bad" && <small>Enter a valid email address</small>}
        </form>
      )}
    </div>
  );
}

export function ToTop() {
  return (
    <button className="totop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
      <svg viewBox="0 0 24 24"><path d="m18 15-6-6-6 6" /></svg>
    </button>
  );
}
