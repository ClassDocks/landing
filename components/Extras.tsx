import { EXTRAS } from "@/lib/content";

export default function Extras() {
  const live = EXTRAS.filter((e) => e.live);
  if (!live.length) return null;
  return (
    <section className="wrap extras">
      <h2 className="big">Also in ClassDock</h2>
      <ul>{live.map((e) => <li key={e.title}><h3>{e.title}</h3><p>{e.body}</p></li>)}</ul>
    </section>
  );
}
