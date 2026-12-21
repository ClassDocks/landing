import type { CSSProperties } from "react";
import { WA } from "@/lib/config";

export default function Hero() {
  return (
    <>
    <section className="wrap hero">
     <div>
      <span className="badge">Built in Nigeria · priced in naira</span>
      <h1>Imagine a school that <em>runs itself.</em></h1>
      <p className="lead">Full classrooms. Parents who trust you. Fees that arrive on time. A principal who finally goes home early.</p>
      <div className="btns"><a href="/contact#demo" className="cta">Book a demo <svg className="arrow"><use href="#g-arrow"/></svg></a><a href={WA} className="ghost wa" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
      <div className="checks"><span><i><svg><use href="#g-check" style={{ color: "#fff" }}/></svg></i>We set it up for you</span><span><i><svg><use href="#g-check" style={{ color: "#fff" }}/></svg></i>Start small</span><span><i><svg><use href="#g-check" style={{ color: "#fff" }}/></svg></i>Pay per student, per term</span></div>
     </div>

     <div className="scene" aria-hidden="true">
      <div className="blob b2"></div><div className="blob b1"></div>
      <div className="sc-card sc-dash rv in">
       <div className="k">OUTSTANDING THIS TERM</div>
       <div className="v">₦1,600,000</div>
       <div className="bar in" style={{ "--w": "11%" } as CSSProperties}><i></i></div>
       <small>₦200,000 collected of ₦1,800,000</small>
       <div className="mini"><div>Present today<b>96%</b></div><div className="g">Report cards<b>Ready</b></div></div>
      </div>
      <div className="sc-card sc-phone"><div className="scr">
       <div className="notif"><span className="ck2"><svg width="15" height="15" style={{ color: "#17231C" }}><use href="#g-check"/></svg></span><div><b>Chiamaka arrived</b><span>7:41 AM · Evergreen Heights</span></div></div>
       <div className="pnote pay"><div><b>₦100,000</b>First Term</div><i>Paid</i></div>
       <div className="pnote"><b>Report card</b>Released by school</div>
      </div></div>
      <div className="sc-card sc-id">
       <div className="top"></div>
       <div className="row"><div className="avatar"><svg width="100%" height="100%" viewBox="0 0 60 70" preserveAspectRatio="xMidYMid slice"><use href="#avatar"/></svg></div><div><b>Chiamaka Okafor</b><small>JSS 2 · Evergreen Heights</small></div></div>
       <svg className="qr" viewBox="0 0 21 21"><use href="#qrp"/></svg>
      </div>
      <div className="sc-card sc-receipt"><div className="l">Receipt ready</div><div className="a">₦100,000</div><div className="s">First Term 2026/2027</div></div>
      <span className="t3d gold float f1"><svg><use href="#g-naira"/></svg></span>
      <span className="t3d float f2 round sm"><svg><use href="#g-check"/></svg></span>
      <span className="t3d brick float f3 sm"><svg><use href="#g-bell"/></svg></span>
     </div>
    </section>
    
    </>
  );
}
