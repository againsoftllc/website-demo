"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { BANNERS, pad2 } from "@/lib/data";
import type { HomeSlide } from "@/lib/shop/api";
import { ChevL, ChevR } from "./Icon";

/** the built-in slides, used when AgainERP has none */
const BUILT_IN: HomeSlide[] = BANNERS.map(([src, alt, href]) => ({ src, alt, href, w: 2828, h: 1052 }));

/** The home slider: the slides set in AgainERP (homepage hero — images from the media library, i.e. Cloudflare R2),
    else the built-in ones. The slider takes the first slide's proportions; phones crop to a taller frame. */
export default function Hero({ slides: fromErp }: { slides?: HomeSlide[] | null }) {
  const slides = fromErp?.length ? fromErp : BUILT_IN;
  const [si, setSi] = useState(0);
  // bumps on every navigation so the progress bar remounts and restarts
  const [run, setRun] = useState(0);
  const n = slides.length;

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
      <div className="slider" style={{ "--slide-ratio": `${slides[0].w} / ${slides[0].h}` } as CSSProperties}>
        <div id="slides">
          {slides.map((b, i) => (
            <Link key={`${i}-${b.src}`} href={b.href} className={`slide ${i === si ? "on" : ""}`} aria-label={b.alt} aria-hidden={i !== si} tabIndex={i === si ? 0 : -1}>
              {/* R2 images are served as they are (already web-sized); the built-in ones go through next/image */}
              <Image src={b.src} alt={b.alt} fill sizes="(max-width: 1320px) 100vw, 1320px" quality={90} priority={i === 0} unoptimized={/^https?:/.test(b.src)} />
            </Link>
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
