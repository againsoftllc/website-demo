"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { useAuth, type Mode } from "./AuthProvider";
import { track } from "@/lib/tracking";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s; // 0–4
}
const LEVELS = ["Too short", "Weak", "Fair", "Good", "Strong"];

function Field({ label, error, children, aside }: { label: string; error?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <label className={`fld ${error ? "err" : ""}`}>
      <span className="fld-top"><span>{label}</span>{aside}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

function Password({ value, onChange, placeholder, auto }: { value: string; onChange: (v: string) => void; placeholder: string; auto: string }) {
  const [show, setShow] = useState(false);
  return (
    <span className="pw">
      <input type={show ? "text" : "password"} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={auto} />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>
        {show
          ? <svg viewBox="0 0 24 24"><path d="M17.9 17.9A10 10 0 0 1 12 20c-7 0-11-8-11-8a18 18 0 0 1 5.1-5.9M9.9 4.2A9 9 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.2 3.2M1 1l22 22" /><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2" /></svg>
          : <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>}
      </button>
    </span>
  );
}

/**
 * Shared login / register form. `onSwitch` lets the host decide how to change mode
 * (the modal swaps in place, the pages navigate to the other route).
 */
export default function AuthForm({ mode, onSwitch, onDone }: { mode: Mode; onSwitch: (m: Mode) => void; onDone: () => void }) {
  const { signIn } = useAuth();
  const reg = mode === "register";
  const [f, setF] = useState({ name: "", id: "", phone: "", email: "", pw: "", pw2: "", remember: true, terms: false });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [forgot, setForgot] = useState(false);
  const set = (k: keyof typeof f) => (v: string | boolean) => { setF((o) => ({ ...o, [k]: v })); setErrs((e) => ({ ...e, [k]: "" })); };
  const lvl = strength(f.pw);

  const validate = () => {
    const e: Record<string, string> = {};
    if (reg) {
      if (f.name.trim().length < 2) e.name = "Enter your full name";
      if (!BD_PHONE.test(f.phone.replace(/[\s-]/g, ""))) e.phone = "Enter a valid number, e.g. 01712345678";
      if (!EMAIL.test(f.email.trim())) e.email = "Enter a valid email address";
      if (lvl < 2) e.pw = "Use at least 8 characters with letters and numbers";
      if (f.pw2 !== f.pw || !f.pw2) e.pw2 = "Passwords don't match";
      if (!f.terms) e.terms = "Please accept the terms to continue";
    } else {
      const id = f.id.trim();
      if (!EMAIL.test(id) && !BD_PHONE.test(id.replace(/[\s-]/g, ""))) e.id = "Enter your email or mobile number";
      if (f.pw.length < 6) e.pw = "Enter your password";
    }
    setErrs(e);
    return !Object.keys(e).length;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    // simulate a network round-trip
    setTimeout(() => {
      const email = reg ? f.email.trim() : f.id.trim();
      const name = reg ? f.name.trim() : email.split("@")[0];
      signIn({ name, email });
      if (reg) track("CompleteRegistration");
      setBusy(false);
      onDone();
    }, 700);
  };

  if (forgot) {
    return (
      <div className="auth-form">
        <div className="auth-title"><h2>Reset password</h2><p>We&apos;ll send a reset link to your email or an OTP to your phone.</p></div>
        <Field label="Email or mobile number"><input value={f.id} onChange={(e) => set("id")(e.target.value)} placeholder="you@example.com" /></Field>
        <button type="button" className="btn btn-red auth-submit" onClick={() => setForgot(false)}>Send reset link</button>
        <p className="auth-switch"><button type="button" onClick={() => setForgot(false)}>← Back to login</button></p>
      </div>
    );
  }

  return (
    <form className="auth-form" onSubmit={submit} noValidate>
      <div className="auth-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={!reg} className={!reg ? "on" : ""} onClick={() => onSwitch("login")}>Login</button>
        <button type="button" role="tab" aria-selected={reg} className={reg ? "on" : ""} onClick={() => onSwitch("register")}>Register</button>
        <i style={{ transform: `translateX(${reg ? 100 : 0}%)` }} />
      </div>

      <div className="auth-title">
        <h2>{reg ? "Create your account" : "Welcome back"}</h2>
        <p>{reg ? "Track orders, save builds and check out faster." : "Log in to track orders and check out faster."}</p>
      </div>

      {reg ? (
        <>
          <Field label="Full name" error={errs.name}><input value={f.name} onChange={(e) => set("name")(e.target.value)} placeholder="Rakib Hasan" autoComplete="name" /></Field>
          <div className="fld-2">
            <Field label="Mobile number" error={errs.phone}><input value={f.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" autoComplete="tel" /></Field>
            <Field label="Email" error={errs.email}><input value={f.email} onChange={(e) => set("email")(e.target.value)} placeholder="you@example.com" inputMode="email" autoComplete="email" /></Field>
          </div>
          <Field label="Password" error={errs.pw}>
            <Password value={f.pw} onChange={set("pw")} placeholder="At least 8 characters" auto="new-password" />
            {f.pw && <span className={`meter l${lvl}`}><span><i /><i /><i /><i /></span>{LEVELS[lvl]}</span>}
          </Field>
          <Field label="Confirm password" error={errs.pw2}><Password value={f.pw2} onChange={set("pw2")} placeholder="Re-enter password" auto="new-password" /></Field>
          <label className={`agree ${errs.terms ? "err" : ""}`}>
            <input type="checkbox" checked={f.terms} onChange={(e) => set("terms")(e.target.checked)} />
            <span className="box" />
            <span>I agree to the <Link href="/terms-conditions" target="_blank">Terms &amp; Conditions</Link> and <Link href="/privacy-policy" target="_blank">Privacy Policy</Link></span>
          </label>
        </>
      ) : (
        <>
          <Field label="Email or mobile number" error={errs.id}><input value={f.id} onChange={(e) => set("id")(e.target.value)} placeholder="you@example.com or 01XXXXXXXXX" autoComplete="username" /></Field>
          <Field label="Password" error={errs.pw} aside={<button type="button" className="link" onClick={() => setForgot(true)}>Forgot password?</button>}>
            <Password value={f.pw} onChange={set("pw")} placeholder="Your password" auto="current-password" />
          </Field>
          <label className="agree">
            <input type="checkbox" checked={f.remember} onChange={(e) => set("remember")(e.target.checked)} />
            <span className="box" /><span>Keep me logged in</span>
          </label>
        </>
      )}

      <button className="btn btn-red auth-submit" disabled={busy}>
        {busy ? <span className="spin" /> : reg ? "Create account" : "Login"}
      </button>

      <div className="or"><span>or continue with</span></div>
      <div className="social">
        <button type="button" className="btn btn-line"><svg viewBox="0 0 24 24" className="g"><path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z" fill="#4285F4" /><path d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z" fill="#34A853" /><path d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2z" fill="#FBBC05" /><path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6z" fill="#EA4335" /></svg>Google</button>
        <button type="button" className="btn btn-line"><svg viewBox="0 0 24 24" className="fb"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>Facebook</button>
      </div>

      <p className="auth-switch">
        {reg ? "Already have an account?" : "New to Ultra Technology?"}{" "}
        <button type="button" onClick={() => onSwitch(reg ? "login" : "register")}>{reg ? "Login" : "Create an account"}</button>
      </p>
    </form>
  );
}
