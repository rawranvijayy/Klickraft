"use client";
import Link from "next/link";
import { useActionState } from "react";
import { sendContact, type FormState } from "./actions";
import { packages } from "@/lib/content";

const initial: FormState = { ok: false, message: "" };

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const v = state.values ?? {};

  if (state.ok) {
    return (
      <div className="form-done" role="status">
        <h2>Message sent</h2>
        <p className="lead">{state.message}</p>
        <a className="btn btn-ghost" href="/">Back to home</a>
      </div>
    );
  }

  return (
    <form action={action} className="form" noValidate>
      <label>
        <span>Name</span>
        <input name="name" autoComplete="name" required maxLength={100} defaultValue={v.name} />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={v.email} />
      </label>
      <label>
        <span>Phone / WhatsApp <em>(optional)</em></span>
        <input name="phone" type="tel" autoComplete="tel" maxLength={30} defaultValue={v.phone} />
      </label>
      <label>
        <span>What do you need?</span>
        <select name="plan" defaultValue={v.plan ?? "Not sure yet"}>
          {packages.map((p) => <option key={p.name}>{p.name}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="full">
        <span>Tell us about your project</span>
        <textarea name="message" rows={5} required maxLength={4000} defaultValue={v.message} />
      </label>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div className="hp" aria-hidden="true">
        <label>Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {state.message && <p className="form-error full" role="alert">{state.message}</p>}
      <button className="btn btn-lime full" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
      <p className="form-note full">By sending this form you agree to our <Link href="/privacy">Privacy Policy</Link>. We use your details only to reply to you.</p>
    </form>
  );
}
