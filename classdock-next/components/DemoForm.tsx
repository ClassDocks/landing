"use client";

import { FormEvent, useState } from "react";
import { WA, WHATSAPP_NUMBER } from "@/lib/config";

type Msg =
  | null
  | { kind: "error" | "info"; text: string }
  | { kind: "link"; href: string };

export default function DemoForm() {
  const [msg, setMsg] = useState<Msg>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const name = get("name"), school = get("school"), students = get("students"), phone = get("phone");

    if (!name || !school || !phone) {
      setMsg({ kind: "error", text: "Please add your name, school and phone number so we can reach you." });
      return;
    }
    const res = await fetch("/api/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, school, students, phone }),
    }).catch(() => null);
    if (res?.ok) {
      setMsg({ kind: "info", text: `Thank you, ${name}. We have your request and will contact you.` });
    } else if (WHATSAPP_NUMBER) {
      const text = `Hello ClassDock, I would like a demo. Name: ${name}. School: ${school}${students ? `. Students: ${students}` : ""}. Phone: ${phone}.`;
      setMsg({ kind: "link", href: `${WA}?text=${encodeURIComponent(text)}` });
    } else {
      setMsg({ kind: "info", text: `Thank you, ${name}. Your request could not be sent. Please try again later.` });
    }
  }

  return (
    <form id="demoForm" className="demo" onSubmit={onSubmit} noValidate>
      <div className="dg">
        <div><label htmlFor="f-name">Your name</label><input id="f-name" name="name" autoComplete="name" required /></div>
        <div><label htmlFor="f-school">School</label><input id="f-school" name="school" autoComplete="organization" required /></div>
        <div><label htmlFor="f-students">Number of students</label><input id="f-students" name="students" inputMode="numeric" placeholder="e.g. 300" /></div>
        <div><label htmlFor="f-phone">Phone or WhatsApp</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" required /></div>
      </div>
      <p className="note">We use these details to contact you. See our <a href="/privacy">privacy policy</a>.</p>
      <div className="act">
        <button type="submit" className="dark">Request a demo</button>
        <a href={WA} className="ghost wa" target="_blank" rel="noopener">Chat on WhatsApp</a>
      </div>
      {msg && (
        <p id="demoMsg" role="status" style={{ color: msg.kind === "error" ? "#A8381E" : "#17231C" }}>
          {msg.kind === "link" ? (
            <a href={msg.href} target="_blank" rel="noopener" style={{ color: "#1F5A3E" }}>Send your request on WhatsApp</a>
          ) : msg.text}
        </p>
      )}
    </form>
  );
}
