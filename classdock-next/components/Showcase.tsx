import type { CSSProperties } from "react";

export default function Showcase() {
  return (
    <>
    <section className="wrap show">
     <div className="center rv"><span className="eyebrow">The owner's view</span><h2 className="big" style={{ maxWidth: "820px" }}>Money, attendance and results. At a glance.</h2><p className="lead">Decisions on facts, not feelings. Open ClassDock and see where your school stands this term.</p></div>
     <div className="win rv">
      <div className="dots"><i></i><i></i><i></i><em>classdock · Evergreen Heights</em></div>
      <div className="kpis">
       <div className="kpi"><div className="k">Outstanding this term</div><div className="v">₦1,600,000</div><div className="bar"><i style={{ "--w": "11%" } as CSSProperties}></i></div><small>₦200,000 collected of ₦1,800,000</small></div>
       <div className="kpi" style={{ flexBasis: "160px" }}><div className="k">Present today</div><div className="v">96%</div><small>Attendance this term</small></div>
       <div className="kpi g" style={{ flexBasis: "160px" }}><div className="k">Report cards</div><div className="v">Ready</div><small>Release when you choose</small></div>
      </div>
      <div className="tbl"><div className="h">Fees by class</div><div className="tbox">
       <div className="tr"><b>JSS 1 A</b><span>7 students · 5 owing</span><b className="owe">₦500,000</b></div>
       <div className="tr"><b>JSS 1 B</b><span>2 students · 2 owing</span><b className="owe">₦200,000</b></div>
       <div className="tr"><b>JSS 2 A</b><span>Fully paid</span><b className="paid">₦0</b></div>
      </div></div>
     </div>
     
    </section>
    </>
  );
}
