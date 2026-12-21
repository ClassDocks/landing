const SHOTS = [
  ["welcome", "One app for the whole school"],
  ["progress", "Attendance and report cards"],
  ["pay", "Pay fees from your phone"],
  ["safety", "Arrival and exit alerts"],
  ["fees", "Parent fee summary"],
  ["receipt", "Receipts to save or share"],
  ["report", "Released report cards"],
  ["admin", "Outstanding fees for staff"],
];

export default function AppShowcase() {
  return (
    <section className="wrap appsec">
      <h2 className="big">The ClassDock app</h2>
      <p className="lead">For parents, teachers and school staff.</p>
      <div className="shots" tabIndex={0} aria-label="App screens">
        {SHOTS.map(([file, label]) => (
          <figure key={file}>
            <img src={`/app/${file}.png`} alt={`ClassDock app screen: ${label}`} width={417} height={741} loading="lazy" />
            <figcaption>{label}</figcaption>
          </figure>
        ))}
      </div>
      <h3>Student ID card with Campus Safety</h3>
      <img className="idcard" src="/app/idcard.png" alt="Sample ClassDock student ID card" loading="lazy" />
    </section>
  );
}
