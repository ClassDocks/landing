import DemoForm from "./DemoForm";

export default function CtaSection() {
  return (
    <section id="demo" className="wrap cta-sec">
      <div className="ctapanel">
        <h2 className="big" style={{ fontSize: "clamp(34px,4.4vw,62px)" }}>Let the next term be the calm one.</h2>
        <p className="lead">Your students deserve a school that runs smoothly. Your team deserves tools that work. Your parents deserve to feel certain.</p>
        <DemoForm />
      </div>
    </section>
  );
}
