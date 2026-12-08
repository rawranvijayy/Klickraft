import type { Metadata } from "next";
import Link from "next/link";
import { FooterBar } from "@/components/Closing";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Klickraft collects, uses and protects the details you share through this website: what we collect, why, who processes it and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "8 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="legal">
        <article className="legal-wrap">
          <h1>Privacy Policy</h1>
          <p className="legal-date">Last updated: {UPDATED}</p>
          <p>
            Klickraft builds websites for businesses in India. This policy explains what personal information this website collects,
            why we collect it, and the choices you have. It applies to klickraft.com and its contact form.
          </p>

          <h2>What we collect</h2>
          <ul>
            <li><strong>The contact form:</strong> your name, email address, phone or WhatsApp number (optional), the package you are interested in, and the message you write.</li>
            <li><strong>WhatsApp:</strong> if you tap the WhatsApp button, a chat opens in WhatsApp. Your number and messages are then handled by WhatsApp under its own terms and privacy policy.</li>
            <li><strong>Performance data:</strong> we use Vercel Speed Insights to measure how fast pages load. It reports anonymous performance data, such as load time and the kind of device or browser.</li>
            <li><strong>Technical logs:</strong> our hosting provider may log your IP address and request details to run and secure the site. We also hold your IP address briefly in the server&apos;s memory to limit repeated form submissions. We do not store it in a database.</li>
          </ul>
          <p>This website does not run advertising or cross-site tracking, and we do not sell your information.</p>

          <h2>How we use it</h2>
          <ul>
            <li>To reply to your enquiry and prepare a quote.</li>
            <li>To deliver the project, if you hire us.</li>
            <li>To keep business and tax records.</li>
            <li>To keep the site fast, secure and free of spam.</li>
          </ul>
          <p>We do not send marketing emails or newsletters unless you ask for them.</p>

          <h2>Who processes your information</h2>
          <ul>
            <li><strong>Resend</strong> delivers the contact form message to our email inbox.</li>
            <li><strong>Vercel</strong> hosts this website and provides Speed Insights.</li>
            <li><strong>WhatsApp (Meta)</strong>, only if you choose to message us there.</li>
          </ul>
          <p>
            These services act on our behalf or on your request, and some of them process data outside India.
            We share your information with no one else, unless the law requires it.
          </p>

          <h2>Your consent</h2>
          <p>
            By sending the contact form you agree that we may use your details as described here. You can withdraw that
            consent at any time by contacting us. Withdrawing does not affect what we did before.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep your enquiry for as long as we need it to respond, to deliver any project you hire us for, and for our
            business and tax records. If you ask us to delete it, we will, unless we are required by law to keep it.
          </p>

          <h2>Your rights</h2>
          <p>
            Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask to see the personal information we hold about
            you, ask us to correct or delete it, withdraw your consent, and raise a grievance. Write to us using the
            {" "}<Link href="/contact">contact form</Link> or on WhatsApp at +91 89283 75489, and say what you would like us to do.
            We will answer as soon as we reasonably can.
          </p>

          <h2>Security</h2>
          <p>
            We use reasonable safeguards, including encrypted connections (HTTPS) and limits on who can read form messages.
            No website can promise perfect security, so please do not send passwords or payment details through the form.
          </p>

          <h2>Children</h2>
          <p>This website is for businesses and adults. It is not meant for anyone under 18.</p>

          <h2>Changes to this policy</h2>
          <p>If we change this policy, we will update the date at the top of this page.</p>

          <h2>Contact</h2>
          <p>
            Questions about this policy? Use the <Link href="/contact">contact form</Link> or message us on WhatsApp at +91 89283 75489.
          </p>
        </article>
      </main>
      <footer className="dark legal-foot">
        <FooterBar />
      </footer>
    </>
  );
}
