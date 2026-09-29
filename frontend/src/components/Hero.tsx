"use client";

import { useEffect, useState } from "react";
import { BANNERS, FONT, pad2 } from "@/lib/data";
import { ChevL, ChevR } from "./Icon";

export default function Hero() {
  const [si, setSi] = useState(0);
  // bumps on every navigation so the progress bar remounts and restarts
  const [run, setRun] = useState(0);
  const n = BANNERS.length;

  const go = (d: number) => {
    setSi((v) => (v + d + n) % n);
    setRun((r) => r + 1);
  };

  useEffect(() => {
    const id = setTimeout(() => go(1), 6000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  return (
    <section className="wrap hero" aria-label="Featured offers">
      <div className="slider">
        <div id="slides">
          {BANNERS.map((b, i) => (
            <a key={i} className={`slide ${i === si ? "on" : ""}`} aria-label={b[4]}>
              <svg viewBox="0 0 1320 440" preserveAspectRatio="xMinYMid slice">
                <defs>
                  <linearGradient id={`g${i}`} x1="0" x2="1"><stop offset="0" stopColor={b[0]} /><stop offset="1" stopColor={b[1]} /></linearGradient>
                  <radialGradient id={`r${i}`}><stop offset="0" stopColor={b[2]} stopOpacity=".55" /><stop offset="1" stopColor={b[2]} stopOpacity="0" /></radialGradient>
                </defs>
                <rect width="1320" height="440" fill={`url(#g${i})`} />
                <circle cx="980" cy="220" r="320" fill={`url(#r${i})`} />
                <g transform="translate(900 90) rotate(-8)">
                  <rect width="260" height="260" rx="30" fill="#18181b" stroke="#3f3f46" strokeWidth="2" />
                  <text x="130" y="165" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="84" fill={b[2]}>{b[6]}</text>
                </g>
                <text x="80" y="140" fontFamily={FONT} fontWeight="700" fontSize="16" letterSpacing="4" fill={b[2]}>{b[3]}</text>
                <text x="80" y="220" fontFamily={FONT} fontWeight="800" fontSize="60" fill="#fff">{b[4]}</text>
                <text x="80" y="268" fontFamily={FONT} fontWeight="600" fontSize="20" fill="#d4d4d8" letterSpacing="2">{b[5]}</text>
                <rect x="80" y="310" width="170" height="52" rx="10" fill="#fff" />
                <text x="165" y="343" textAnchor="middle" fontFamily={FONT} fontWeight="800" fontSize="16" fill="#111">SHOP NOW</text>
              </svg>
            </a>
          ))}
        </div>
        <button className="harrow l" onClick={() => go(-1)} aria-label="Previous"><ChevL /></button>
        <button className="harrow r" onClick={() => go(1)} aria-label="Next"><ChevR /></button>
        <div className="counter" id="counter">{pad2(si + 1)} <span>/ {pad2(n)}</span></div>
        <div className="progress run" id="prog" key={run} />
      </div>
    </section>
  );
}
