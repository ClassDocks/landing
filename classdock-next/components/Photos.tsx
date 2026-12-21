const ITEMS = [
  ["classroom", "Results and records", "A pupil working on a laptop in a computer class"],
  ["teacher", "Built for teachers", "A teacher explaining maths at a chalkboard"],
  ["lesson", "More time for lessons", "A teacher leading a lesson"],
  ["helping", "Attention for every pupil", "A teacher and a pupil at a whiteboard"],
  ["parent", "Parents kept informed", "A mother and father with their baby daughter"],
  ["guardians", "Guardians too", "An older couple smiling at home"],
];

export default function Photos() {
  return (
    <section className="wrap gallery">
      <h2 className="fr">ClassDock for your whole school</h2>
      <div className="photos">
        {ITEMS.map(([file, title, alt]) => (
          <figure key={file}>
            <img src={`/photos/${file}.jpg`} alt={alt} loading="lazy" />
            <figcaption>{title}</figcaption>
          </figure>
        ))}
      </div>
      <br />
      <br />
      <br />
    </section>
  );
}
