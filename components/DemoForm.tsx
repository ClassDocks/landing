"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { WA, WHATSAPP_NUMBER } from "@/lib/config";

type Fields = { name: string; school: string; students: string; phone: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

// Order matches the visual order of the inputs, so focus lands on the first problem.
const ORDER: (keyof Fields)[] = ["name", "school", "phone", "students"];

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.length < 2) e.name = "Please enter your name.";
  if (f.school.length < 2) e.school = "Please enter your school's name.";
  if (f.students && !/^\d{1,6}$/.test(f.students.replace(/[,\s]/g, ""))) {
    e.students = "Numbers only, e.g. 300.";
  }
  const digits = f.phone.replace(/\D/g, "");
  if (!/^[+\d\s()-]+$/.test(f.phone) || digits.length < 10 || digits.length > 15) {
    e.phone = "Enter a number we can reach, e.g. 0803 123 4567.";
  }
  return e;
}

function waMessage(f: Fields) {
  const text =
    `Hello ClassDock, I would like a demo. Name: ${f.name}. School: ${f.school}` +
    `${f.students ? `. Students: ${f.students}` : ""}. Phone: ${f.phone}.`;
  return `${WA}?text=${encodeURIComponent(text)}`;
}

export default function DemoForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<Fields | null>(null);
  const [draft, setDraft] = useState<Fields | null>(null);

  // Move focus to the confirmation so screen-reader and keyboard users land on it.
  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const fields: Fields = { name: get("name"), school: get("school"), students: get("students"), phone: get("phone") };

    const errs = validate(fields);
    setErrors(errs);
    const firstBad = ORDER.find((k) => errs[k]);
    if (firstBad) {
      (formRef.current?.elements.namedItem(firstBad) as HTMLInputElement | null)?.focus();
      return;
    }

    // Honeypot: real people never see or fill this. Pretend success, send nothing.
    if (get("website")) {
      setSent(fields);
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setDraft(fields);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    const res = await fetch("/api/demo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, page: window.location.pathname }),
      signal: ctrl.signal,
    }).catch(() => null);
    clearTimeout(timer);

    if (res?.ok) {
      setSent(fields);
      setStatus("sent");
      formRef.current?.reset();
    } else {
      setStatus("failed"); // form values stay in place so nothing has to be retyped
    }
  }

  // Clear a field's error as soon as the person starts fixing it.
  function onInput(e: FormEvent<HTMLFormElement>) {
    const k = (e.target as HTMLInputElement).name as keyof Fields;
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  }

  if (status === "sent" && sent) {
    const first = sent.name.split(" ")[0];
    return (
      <div className="demo demo-done" ref={doneRef} tabIndex={-1} role="status">
        <h3>Thank you, {first}.</h3>
        <p>
          We have your request for <strong>{sent.school}</strong> and will contact you on <strong>{sent.phone}</strong>.
        </p>
        {WHATSAPP_NUMBER && (
          <a href={waMessage(sent)} className="dark wa" target="_blank" rel="noopener">
            Want a faster reply? Message us on WhatsApp
          </a>
        )}
      </div>
    );
  }

  const field = (k: keyof Fields) => ({
    id: `f-${k}`,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });
  const err = (k: keyof Fields) =>
    errors[k] ? <p id={`e-${k}`} className="ferr">{errors[k]}</p> : null;

  return (
    <form id="demoForm" ref={formRef} className="demo" onSubmit={onSubmit} onInput={onInput} noValidate>
      <h3 className="ftitle">Tell us about your school</h3>
      <p className="reqnote"><span className="req" aria-hidden="true">*</span> Required</p>
      <div className="dg">
        <div className="full">
          <label htmlFor="f-name">Your name <span className="req" aria-hidden="true">*</span></label>
          <input {...field("name")} autoComplete="name" maxLength={100} required aria-required="true" />
          {err("name")}
        </div>
        <div className="full">
          <label htmlFor="f-school">School <span className="req" aria-hidden="true">*</span></label>
          <input {...field("school")} autoComplete="organization" maxLength={150} required aria-required="true" />
          {err("school")}
        </div>
        <div>
          <label htmlFor="f-phone">Phone or WhatsApp <span className="req" aria-hidden="true">*</span></label>
          <input {...field("phone")} type="tel" autoComplete="tel" maxLength={25} placeholder="e.g. 0803 123 4567" required aria-required="true" />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="f-students">Number of students <span className="optl">(optional)</span></label>
          <input {...field("students")} inputMode="numeric" maxLength={7} placeholder="e.g. 300" />
          {err("students")}
        </div>
      </div>

      {/* Honeypot, hidden from people and assistive tech. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="note">
        By requesting a demo you agree that we may contact you by phone or WhatsApp. See our <a href="/privacy">privacy policy</a>.
      </p>
      <div className="act">
        <button type="submit" className="dark" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending…" : "Request a demo"}
        </button>
        <a href={WA} className="ghost wa" target="_blank" rel="noopener">Prefer WhatsApp? Chat with us</a>
      </div>

      {status === "failed" && (
        <p id="demoMsg" role="alert" className="demo-fail">
          We could not send that just now. Your details are still here, so you can try again
          {WHATSAPP_NUMBER && draft ? (
            <>
              , or{" "}
              <a href={waMessage(draft)} target="_blank" rel="noopener" style={{ color: "#1F5A3E" }}>
                send them to us on WhatsApp
              </a>
            </>
          ) : null}
          .
        </p>
      )}
    </form>
  );
}