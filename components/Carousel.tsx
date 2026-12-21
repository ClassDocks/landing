"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MODULES } from "@/lib/content";
import Tile from "./Icon";

export default function Carousel() {
  const track = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState({ left: 0, width: 30 });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    const w = Math.max(12, (el.clientWidth / el.scrollWidth) * 100);
    setBar({ width: w, left: p * (100 - w) });
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".mod");
    const step = card ? card.getBoundingClientRect().width + 20 : 300;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="platform" className="wrap car">
      <div className="rv" style={{ maxWidth: 820, display: "flex", flexDirection: "column", gap: 16 }}>
        <span className="eyebrow">One platform</span>
        <h2 className="big">Everything your school does, in one place.</h2>
        <p className="lead">Switch on only what you need. Add the rest when you are ready.</p>
      </div>
      <div>
        <div className="track" ref={track} onScroll={update} tabIndex={0} aria-label="Platform modules">
          {MODULES.map((m) => (
            <article className="mod" key={m.title}>
              <Tile glyph={m.glyph} tone={m.tone} size="lg" />
              <h3>{m.title}</h3>
              <p>{m.body}</p>
              <div className="tags">{m.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="ctl">
          <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="Previous">
            <svg width="18" height="18" aria-hidden="true"><use href="#g-left" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="Next">
            <svg width="18" height="18" aria-hidden="true"><use href="#g-arrow" /></svg>
          </button>
          <div className="prog" aria-hidden="true"><i style={{ width: `${bar.width}%`, left: `${bar.left}%` }} /></div>
        </div>
      </div>
    </section>
  );
}
