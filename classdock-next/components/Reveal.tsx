"use client";

import { useEffect } from "react";

/** Adds `.in` to `.rv` elements (and the fee bar) as they scroll into view. */
export default function Reveal() {
  useEffect(() => {
    const show = (el: Element) => el.classList.add("in");
    const els = document.querySelectorAll(".rv, .win .bar");
    if (!("IntersectionObserver" in window)) { els.forEach(show); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
