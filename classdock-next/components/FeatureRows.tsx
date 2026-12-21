

export default function FeatureRows() {
  return (
    <>
    <div className="wrap rows">
     <section id="fees" className="row">
      <div className="txt rv">
       <span className="eyebrow">Get paid, on time</span>
       <h3>Fees that arrive without the chasing.</h3>
       <div className="sub"><b>Pay from any phone</b><span>Parents pay by card, bank transfer or USSD, and a receipt is ready right away.</span></div>
       <div className="sub"><b>In full or in instalments</b><span>Let families pay in parts, straight into your account.</span></div>
       <div className="sub"><b>Fee records by class</b><span>See who has paid and who owes, class by class.</span></div>
       <div><a href="/pricing" className="ghost sm">See pricing</a></div>
      </div>
      <div className="vis gd rv" aria-hidden="true"><div className="bg"></div>
       <div className="layer ui" style={{ left: "12%", top: "6%", width: "62%" }}><div className="t">School fees</div><div className="amt">₦100,000</div><div style={{ font: "500 12px/1.3 'DM Sans'", color: "var(--mute)" }}>First Term 2026/2027 · Chiamaka Okafor</div><div className="opt on">Pay in full<i></i></div><div className="opt">Pay in instalments<i></i></div><div className="pbtn">Pay now</div></div>
       <div className="layer ui" style={{ right: "2%", bottom: "8%", width: "54%", transform: "rotate(3deg)", background: "var(--marigold)", border: "0" }}><div className="t" style={{ color: "var(--ink)" }}>Receipt ready</div><div style={{ font: "700 26px/1.1 'Fraunces'", marginTop: "8px" }}>₦100,000</div><div style={{ font: "500 12px/1.3 'DM Sans'" }}>Paid · sent to parent</div></div>
       <span className="t3d gold layer" style={{ left: "2%", bottom: "16%", transform: "rotate(-8deg)" }}><svg><use href="#g-naira"/></svg></span>
      </div>
     </section>

     <section id="day" className="row flip">
      <div className="txt rv">
       <span className="eyebrow">Run the school day</span>
       <h3>Registers, records and timetable. Sorted.</h3>
       <div className="sub"><b>Records with bulk import</b><span>Bring in your whole school at once. No weekend of data entry.</span></div>
       <div className="sub"><b>Attendance that counts itself</b><span>The register fills in and the percentages work themselves out.</span></div>
       <div className="sub"><b>Timetable, calendar, announcements</b><span>Parents stop asking because they already know.</span></div>
       <div><a href="/pricing" className="ghost sm">See what is in Core</a></div>
      </div>
      <div className="vis gr rv" aria-hidden="true"><div className="bg"></div>
       <div className="layer ui reg" style={{ left: "4%", top: "8%", width: "66%" }}><div className="t">JSS 2 A · Register</div>
        <div style={{ height: "10px" }}></div>
        <div className="r"><span className="av">CO</span>Chiamaka O.<span className="chip p">Present</span></div>
        <div className="r"><span className="av">TA</span>Tunde A.<span className="chip p">Present</span></div>
        <div className="r"><span className="av">NE</span>Ngozi E.<span className="chip a">Absent</span></div>
        <div className="r"><span className="av">IB</span>Ibrahim B.<span className="chip p">Present</span></div>
       </div>
       <div className="layer ui" style={{ right: "0", bottom: "6%", width: "60%" }}><div className="t">Timetable</div><div className="tt"><i className="g">Mon</i><i className="g">Tue</i><i className="g">Wed</i><i className="g">Thu</i><i className="g">Fri</i><i className="y">Math</i><i>Eng</i><i className="b">Sci</i><i className="y">Math</i><i>Civic</i></div></div>
       <span className="t3d layer round" style={{ right: "6%", top: "6%" }}><svg><use href="#g-cal"/></svg></span>
      </div>
     </section>

     <section id="results" className="row">
      <div className="txt rv">
       <span className="eyebrow">Results without the stress</span>
       <h3>Enter the score once. Release when you are ready.</h3>
       <div className="sub"><b>Scores as teachers go</b><span>Teachers enter scores once, and grading follows.</span></div>
       <div className="sub"><b>Report cards that fill themselves</b><span>Report sheets are ready when the scores are in.</span></div>
       <div className="sub"><b>Release in one click</b><span>You choose when parents see results.</span></div>
       <div><a href="/pricing" className="ghost sm">See what is in Core</a></div>
      </div>
      <div className="vis br rv" aria-hidden="true"><div className="bg"></div>
       <div className="layer ui rc" style={{ left: "10%", top: "6%", width: "66%" }}><div className="hd"><div className="t">Report card</div><span className="chip p">Ready</span></div><div style={{ font: "500 20px/1.1 'Fraunces'", margin: "10px 0 8px" }}>Chiamaka Okafor</div>
        <div className="s"><span>Mathematics</span><b>A</b></div><div className="s"><span>English</span><b>B</b></div><div className="s"><span>Basic Science</span><b>A</b></div>
        <div className="rel">Release to parents</div></div>
       <div className="layer ui" style={{ right: "0", bottom: "8%", width: "50%", transform: "rotate(3deg)" }}><div className="t">Parent phone</div><div style={{ font: "700 14px/1.3 'DM Sans'", marginTop: "8px" }}>Results are out</div><div style={{ font: "500 12px/1.3 'DM Sans'", color: "var(--mute)" }}>First Term 2026/2027</div></div>
       <span className="t3d brick layer" style={{ left: "0", bottom: "14%", transform: "rotate(-8deg)" }}><svg><use href="#g-doc"/></svg></span>
      </div>
     </section>
    </div>
    </>
  );
}
