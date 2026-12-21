import { FAQS } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="wrap faqs">
      <h2 className="big rv" style={{ fontSize: "clamp(30px,3.6vw,50px)" }}>Questions owners ask first.</h2>
      <div>
        {FAQS.map((f) => (
          <details className="fq" key={f.q}>
            <summary>
              <span>{f.q}</span>
              <span className="pm"><svg width="16" height="16" aria-hidden="true"><use href="#g-plus" /></svg></span>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
