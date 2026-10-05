"use client";

import { useEffect, useRef, useState, type AnimationEvent } from "react";
import { createPortal } from "react-dom";
import { CompareIcon } from "./CompareButton";
import { MAX_COMPARE, useCompare } from "./CompareProvider";
import CompareView from "./CompareView";

/** where the sheet starts: just under the (sticky) site header */
const headerBottom = () => Math.max(0, Math.round(document.querySelector(".site-hdr")?.getBoundingClientRect().bottom ?? 0));

/**
 * The compare page in a sheet that slides up under the site header.
 * `closing` plays the slide-down; `onClosed` fires once it has finished so the parent can unmount it.
 */
export default function CompareSheet({ closing, onClose, onClosed }: { closing: boolean; onClose: () => void; onClosed: () => void }) {
  const { products } = useCompare();
  const [top, setTop] = useState(headerBottom);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement, body = document.body;
    // lock the page behind without the layout jumping when the scrollbar disappears
    const gutter = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (gutter) body.style.paddingRight = `${gutter}px`;
    body.classList.add("cmp-open");
    closeBtn.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    const onResize = () => setTop(headerBottom());
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      html.style.overflow = "";
      body.style.paddingRight = "";
      body.classList.remove("cmp-open");
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const done = (e: AnimationEvent) => { if (closing && e.animationName === "cmp-sheet-out") onClosed(); };

  return createPortal(
    <div className={`cmp-sheet-root ${closing ? "out" : ""}`} style={{ ["--top" as string]: `${top}px` }}>
      <div className="cmp-sheet-bg" onClick={onClose} />
      <section className="cmp-sheet" role="dialog" aria-modal="true" aria-label="Product comparison" onAnimationEnd={done}>
        <div className="cmp-sheet-bar">
          <span className="cmp-sheet-t"><CompareIcon />Compare <b>{products.length}/{MAX_COMPARE}</b></span>
          <span className="grip" aria-hidden />
          <button ref={closeBtn} className="cmp-sheet-x" onClick={onClose} aria-label="Close comparison">
            <svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>
        <div className="cmp-sheet-body"><CompareView inSheet /></div>
      </section>
    </div>,
    document.body,
  );
}
