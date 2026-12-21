"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WA } from "@/lib/config";

const LINKS = [
  ["/", "Home"],
  ["/platform", "Products"],
  ["/safety", "Campus Safety"],
  ["/pricing", "Pricing"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  // While the menu is open: stop the page scrolling and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header className="hdr">
      <div className="wrap hdrin">
        <a href="/" className="logo">
          <span className="mark fr">CD</span>
          <span className="fr" style={{ fontWeight: 700, fontSize: 22, letterSpacing: "-.01em" }}>ClassDock</span>
        </a>
        <nav id="navlinks" className={`navlinks${open ? " open" : ""}`} aria-label="Main">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</a>
          ))}
          <a href="/contact" className="cta menuonly">Book a demo</a>
          <a href={WA} className="ghost menuonly" target="_blank" rel="noopener">Chat on WhatsApp</a>
        </nav>
        <a href="/contact" className="cta hdrcta" aria-current={path === "/contact" ? "page" : undefined}>Book a demo</a>
        <button className="menu" aria-label="Menu" aria-expanded={open} aria-controls="navlinks" onClick={() => setOpen((o) => !o)}>
          <span className="bars" aria-hidden="true"><i /><i /><i /></span>
        </button>
      </div>
    </header>
  );
}
