"use client";

import { useEffect, useState } from "react";

const SLIDES = [
  { file: "gate", alt: "A school building with pupils walking outside", text: "One system for the whole school." },
  { file: "classroom", alt: "A pupil working on a laptop", text: "Results and records, without the paperwork." },
  { file: "room", alt: "A classroom with desks and a blackboard", text: "Spend less time on admin and more on teaching." },
];

export default function Slideshow() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), 5000);
    return () => clearTimeout(t);
  }, [i, playing]);

  return (
    <section className="slides" aria-roledescription="carousel" aria-label="School life">
      {SLIDES.map((s, n) => (
        <div key={s.file} className={n === i ? "slide on" : "slide"} aria-hidden={n !== i}>
          <img src={`/photos/${s.file}.jpg`} alt={s.alt} />
          <div className="wrap caption">
            {n === 0 ? <h1 className="fr">{s.text}</h1> : <p className="fr">{s.text}</p>}
            <a href="/contact" className="cta" tabIndex={n === i ? 0 : -1}>Book a demo</a>
          </div>
        </div>
      ))}
      <div className="dotsrow">
        {SLIDES.map((s, n) => (
          <button key={s.file} type="button" className="dot" aria-label={`Show slide ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} />
        ))}
        <button type="button" className="pause" onClick={() => setPlaying((p) => !p)}>{playing ? "Pause" : "Play"}</button>
      </div>
    </section>
  );
}
