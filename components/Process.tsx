import { steps } from "@/lib/content";
import { Split, d } from "./Split";

const PAYMENTS = [
  { pct: 50, name: "Advance", note: "Before work starts", color: "#3b82f6" },
  { pct: 30, name: "On preview", note: "When you see the preview link", color: "#bfdbfe" },
  { pct: 20, name: "Go-live", note: "Before the site goes live", color: "#a3e635" },
];

export default function Process() {
  return (
    <section className="dark" id="process">
      <div className="wrap process-grid">
        <div className="process-intro">
          <Split text="Nine steps. No guesswork." />
          <p className="lead" data-reveal style={d(4)}>Every project follows the same path, so you always know what happens next and when payment is due.</p>
          <div className="pay" data-reveal style={d(5)}>
            <div className="pay-head"><b>How you pay</b><span>3 payments</span></div>
            <div className="pay-bar" aria-hidden="true">
              {PAYMENTS.map((p, i) => (
                <i key={p.name} style={{ "--w": p.pct, "--c": p.color, "--i": i } as React.CSSProperties} />
              ))}
            </div>
            <ul className="pay-list">
              {PAYMENTS.map((p) => (
                <li key={p.name} style={{ "--c": p.color } as React.CSSProperties}>
                  <span className="dot" aria-hidden="true" />
                  <div><b>{p.name}</b><small>{p.note}</small></div>
                  <strong>{p.pct}%</strong>
                </li>
              ))}
            </ul>
            <p className="pay-note">Projects above ₹1,50,000 can be split 40 / 20 / 20 / 20.</p>
          </div>
        </div>
        <ol className="tl">
          <span className="tl-track" aria-hidden="true"><span className="tl-fill" /></span>
          {steps.map(([title, text, tag]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              {tag && <span className="paytag">{tag}</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
