"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { WhatsApp } from "./Icon";

const WA_NUMBER = "8801771833944"; // sales hotline 01771-833944
const MESSENGER_URL = "https://m.me/ultratechbd"; // TODO: confirm the Facebook page username
const waLink = (text: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export default function ContactFab() {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState(false);
  const [msg, setMsg] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  // close on outside tap / Escape (touch devices have no hover)
  useEffect(() => {
    if (!open && !chat) return;
    const away = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) { setOpen(false); setChat(false); } };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setChat(false); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", esc); };
  }, [open, chat]);

  const send = (e: FormEvent) => {
    e.preventDefault();
    window.open(waLink(msg.trim() || "Hi Ultra Technology, I need some help."), "_blank", "noopener,noreferrer");
    setMsg("");
    setChat(false);
  };

  return (
    <div ref={ref} className={`fab ${open ? "open" : ""}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {chat && (
        <div className="fab-chat" role="dialog" aria-label="Live chat">
          <header>
            <span className="dot" />
            <div><b>Ultra Technology Support</b><small>Typically replies in a few minutes</small></div>
            <button type="button" aria-label="Close chat" onClick={() => setChat(false)}><svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
          </header>
          <div className="fab-chat-body">
            <p className="bubble">Hi there 👋 How can we help you today? Ask about stock, prices, EMI or a custom PC build.</p>
          </div>
          <form onSubmit={send}>
            <input autoFocus value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Type your message…" aria-label="Your message" />
            <button className="btn btn-red" aria-label="Send"><svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></svg></button>
          </form>
          <a className="fab-chat-call" href="tel:+8801771833944">Or call 01771-833944</a>
        </div>
      )}

      <div className="fab-items" aria-hidden={!open}>
        <button type="button" tabIndex={open ? 0 : -1} className="fab-it" style={{ background: "#E3121B" }} onClick={() => { setChat(true); setOpen(false); }}>
          <span className="lbl">Live chat</span>
          <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></svg>
        </button>
        <a tabIndex={open ? 0 : -1} className="fab-it" style={{ background: "linear-gradient(45deg,#0099FF,#A033FF,#FF5280)" }} href={MESSENGER_URL} target="_blank" rel="noopener noreferrer">
          <span className="lbl">Messenger</span>
          <svg viewBox="0 0 24 24" className="fill"><path d="M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.1 7.1v3.3l3-1.7c1.2.3 2.5.5 3.9.5 5.6 0 10-4.1 10-9.6S17.6 2 12 2zm1 12.9-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.5 5.8z" /></svg>
        </a>
        <a tabIndex={open ? 0 : -1} className="fab-it" style={{ background: "#25D366" }} href={waLink("Hi Ultra Technology, I need some help.")} target="_blank" rel="noopener noreferrer">
          <span className="lbl">WhatsApp</span>
          <WhatsApp />
        </a>
      </div>

      <button type="button" className="fab-main" aria-label={open ? "Close contact options" : "Contact us"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open
          ? <svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>
          : <svg viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0 1 18 0v6" /><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" /></svg>}
      </button>
    </div>
  );
}
