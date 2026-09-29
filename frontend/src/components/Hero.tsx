"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BANNERS, pad2 } from "@/lib/data";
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
            <Link key={b[0]} href={b[2]} className={`slide ${i === si ? "on" : ""}`} aria-label={b[1]} aria-hidden={i !== si} tabIndex={i === si ? 0 : -1}>
              <Image src={b[0]} alt={b[1]} fill sizes="(max-width: 1320px) 100vw, 1320px" priority={i === 0} />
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
