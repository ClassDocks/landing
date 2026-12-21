

export default function CampusSafety() {
  return (
    <>
    <section id="safety" className="safety"><div className="wrap">
     <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px" }} className="rv"><span className="eyebrow">Campus Safety</span><h2 className="big">Know who is on campus.</h2><p className="lead">A photo ID card with a secure QR code. A scan at the gate. A message to the parent. Early departures need approval first.</p></div>
     <div className="flow">
      <div className="step3 rv"><span className="n">1 · The ID card</span>
       <div className="wcard"><div className="idphoto"><svg width="100%" height="100%" viewBox="0 0 60 70" preserveAspectRatio="xMidYMid slice"><use href="#avatar"/></svg></div><div style={{ flex: "1", minWidth: "0" }}><b>Chiamaka Okafor</b><small>JSS 2 · Evergreen Heights</small></div><svg className="qrm" viewBox="0 0 21 21"><use href="#qrp"/></svg></div>
       <p style={{ color: "#B7CFC0", fontSize: "14px" }}>Every student gets a photo ID card with a secure QR code.</p></div>
      <div className="step3 rv"><span className="n">2 · The gate</span>
       <div className="scan"><span className="line"></span><svg className="qrm" viewBox="0 0 21 21"><use href="#qrp"/></svg><div className="wcard" style={{ flex: "1", padding: "14px" }}><div><b>Scanned at Evergreen Heights gate</b><small>7:41 AM · Recorded for attendance</small></div></div></div>
       <p style={{ color: "#B7CFC0", fontSize: "14px" }}>One scan at the gate, recorded for attendance.</p></div>
      <div className="step3 g rv"><span className="n">3 · The parent</span>
       <div className="wcard"><span className="t3d gold sm round"><svg><use href="#g-check"/></svg></span><div><b>Chiamaka arrived</b><small>7:41 AM</small></div></div>
       <span className="pill">SMS alerts rolling out</span>
       <p style={{ color: "#D3E4D9", fontSize: "14px" }}>The parent knows the moment their child arrives.</p></div>
     </div>
    </div></section>
    </>
  );
}
