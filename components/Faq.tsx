import { faq } from "@/lib/content";
import { Split, d } from "./Split";

export default function Faq() {
  return (
    <section className="paper" id="faq">
      <div className="wrap faq-grid">
        <div>
          <Split text="Questions, answered." />
          <p className="lead" data-reveal style={d(3)}>Still unsure? Ask us on a free discovery call.</p>
        </div>
        <div className="qa">
          {faq.map(([q, a], i) => (
            <details key={q} data-reveal style={d(i)}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
