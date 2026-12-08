import { steps } from "@/lib/content";
import { Split, d } from "./Split";

export default function Process() {
  return (
    <section className="dark" id="process">
      <div className="wrap process-grid">
        <div className="process-intro">
          <Split text="Nine steps. No guesswork." />
          <p className="lead" data-reveal style={d(4)}>Every project follows the same path, so you always know what happens next and when payment is due.</p>
          <div className="pay" role="img" aria-label="Payment schedule: 50% advance, 30% on preview, 20% at go-live" data-reveal style={d(5)}>
            <div>50%<small>Advance</small></div>
            <div>30%<small>On preview</small></div>
            <div>20%<small>Go-live</small></div>
          </div>
        </div>
        <ol className="tl">
          <span className="tl-track" aria-hidden="true"><span className="tl-fill" /></span>
          {steps.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
