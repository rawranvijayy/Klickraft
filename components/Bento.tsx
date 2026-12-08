import { Split, d } from "./Split";

type Tile = { title: string; text: string; big?: string; cls?: string; visual?: React.ReactNode };

const why: Tile[] = [
  { cls: "s3 tall dark-card", big: "24/7", title: "Your website is open when you’re not.", text: "A customer searching at 10 pm on a Sunday should find your prices, your hours and a WhatsApp button, not a closed shop or an outdated page." },
  { cls: "s3", big: "24h", title: "A clear quote, fast.", text: "After a free discovery call you get fixed prices and a full quote within 24 hours. No guessing." },
  { cls: "s3", big: "9 steps", title: "You always know what’s next.", text: "One process for every project, with payment split 50, 30 and 20 along the way." },
  { cls: "s2", big: "Yours", title: "You own all of it.", text: "Design, content and full source code are handed over after the final payment." },
  { cls: "s2 hide-sm", big: "1–3 months", title: "Support is included.", text: "1 to 3 months of free support after launch, depending on your package." },
  { cls: "s2 hide-sm", big: "Phone first", title: "Built for small screens.", text: "Every package is built mobile-first and includes a WhatsApp button, so a customer can message you in one tap." },
];

const services: Tile[] = [
  {
    cls: "s4",
    title: "Show up when customers search.",
    text: "Clean structure, fast loading and on-page SEO on every site, with technical SEO in the Business package. Sitemap, schema and Google My Business are available as an add-on.",
    visual: (
      <div className="serp" aria-hidden="true" data-ui>
        <span>yourbusiness.in</span>
        <b>Your Business | Trusted services in your city</b>
        <p>Call or WhatsApp today. See our work, prices and opening hours.</p>
      </div>
    ),
  },
  {
    cls: "s2 dark-card",
    title: "Fast on every phone.",
    text: "Speed-optimised, responsive and tested across browsers before launch.",
    visual: (
      <ul className="vis dk checks" aria-hidden="true" data-ui>
        <li>Mobile friendly</li>
        <li>Loads fast</li>
        <li>Tested on Chrome, Safari, Edge</li>
      </ul>
    ),
  },
  {
    cls: "s2",
    title: "Enquiries come straight to you.",
    text: "A contact form, WhatsApp button and Google Map on every website.",
    visual: (
      <div className="chat" aria-hidden="true" data-ui>
        <p>Hi, are you open on Sunday?</p>
        <p className="me">Yes, 10 am to 6 pm.</p>
      </div>
    ),
  },
  {
    cls: "s2",
    title: "Sell and get paid online.",
    text: "Cart, Razorpay or PayU, order emails and an admin panel for up to 50 products.",
    visual: (
      <div className="vis checkout" aria-hidden="true" data-ui>
        <div className="co-row"><span>Order · 2 items</span><b>₹1,499</b></div>
        <div className="co-pay"><i>UPI</i><i>Card</i><i>Net banking</i></div>
        <u>Pay now</u>
      </div>
    ),
  },
  {
    cls: "s2",
    title: "Let customers book.",
    text: "Appointment and booking systems as an add-on, or a full custom web app.",
    visual: (
      <div className="vis booking" aria-hidden="true" data-ui>
        <div className="days"><span>Mon</span><span>Tue</span><span className="on">Wed</span><span>Thu</span><span>Fri</span></div>
        <div className="slots"><i>10:00</i><i className="on">11:30</i><i>4:00</i></div>
      </div>
    ),
  },
  {
    cls: "s3",
    title: "Update it yourself.",
    text: "A blog or editable content section means you can change text and add posts without a developer.",
    visual: (
      <div className="vis editor" aria-hidden="true" data-ui>
        <div className="ed-bar"><b>B</b><i>I</i><span>Link</span><u>Publish</u></div>
        <div className="ed-title">Today&apos;s special</div>
        <div className="ed-lines"><s /><s /></div>
      </div>
    ),
  },
  {
    cls: "s3 dark-card hide-sm",
    title: "Kept safe and up to date.",
    text: "Care plans cover hosting checks, backups, security updates and edits, from ₹1,000 a month.",
    visual: (
      <div className="vis dk toggles" aria-hidden="true" data-ui>
        {["Backups", "Security updates", "Uptime monitoring"].map((n) => (
          <div key={n}><span>{n}</span><i /></div>
        ))}
      </div>
    ),
  },
];

function Tiles({ items }: { items: Tile[] }) {
  return (
    <div className="bento">
      {items.map((t, i) => (
        <article key={t.title} className={`tile ${t.cls ?? ""}`} data-reveal style={d(i)}>
          {t.big && <div className="big">{t.big}</div>}
          {t.visual}
          <h3>{t.title}</h3>
          <p>{t.text}</p>
        </article>
      ))}
    </div>
  );
}

export function Why() {
  return (
    <section className="paper" id="why">
      <div className="wrap">
        <div className="head">
          <Split text="People search before they call." />
          <p className="lead" data-reveal style={d(5)}>Customers check your website, your Google listing and your WhatsApp before they pick up the phone. We make sure all three tell the same professional story.</p>
        </div>
        <Tiles items={why} />
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="white" id="services">
      <div className="wrap">
        <div className="head">
          <Split text="What your business gets." />
          <p className="lead" data-reveal style={d(4)}>Not pages and plugins. Results you can point to: found, trusted, contacted.</p>
        </div>
        <Tiles items={services} />
      </div>
    </section>
  );
}
