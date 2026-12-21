import { PLANS } from "@/lib/content";
import Tile from "./Icon";

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="wrap">
        <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 760 }}>
          <span className="eyebrow">Pricing</span>
          <h2 className="big">Pay for the students you have. Nothing you do not.</h2>
          <p className="lead">One price per student, per term, in naira. Choose the level that fits today and grow into the next.</p>
        </div>
        <div className="plans">
          {PLANS.map((p) => (
            <div key={p.name} className={`plan rv${p.popular ? " pop" : ""}`}>
              {p.popular && <span className="pill">Most popular</span>}
              <Tile glyph={p.glyph} tone={p.tone} size="sm" />
              <div className="nm">{p.name}</div>
              <div>
                <div className="price">{p.price}</div>
                <div className="per">per student, per term</div>
              </div>
              <div className="tg">{p.tagline}</div>
              <hr />
              <div className="feats">
                {p.features.map((f) => (
                  <div className="ft" key={f}><span className="ck">✓</span><span>{f}</span></div>
                ))}
              </div>
              <div className="go">
                <a href="/contact#demo" className={p.popular ? "cta" : "ghost"}>Book a demo</a>
              </div>
            </div>
          ))}
        </div>
        <p className="pnote2">Prices are per student, per term, in naira. Onboarding and data migration are quoted per school. Dedicated and school-branded options are available on request.</p>
      </div>
    </section>
  );
}
