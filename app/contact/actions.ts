"use server";
import { headers } from "next/headers";
import { Resend } from "resend";
import { packages } from "@/lib/content";

export type FormState = {
  ok: boolean;
  message: string;
  values?: Record<string, string>;
};

const TO = "rawranvijayy@gmail.com";
const FROM = process.env.CONTACT_FROM || "Klickraft <onboarding@resend.dev>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLANS = [...packages.map((p) => p.name), "Not sure yet"];
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

// ponytail: in-memory per-instance limiter; swap for Upstash/Redis if traffic or multiple instances matter
const hits = new Map<string, number[]>();

function isLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.set(ip, [...recent, now]);
  return recent.length >= MAX_PER_WINDOW;
}

const field = (fd: FormData, key: string, max: number): string =>
  String(fd.get(key) ?? "").trim().slice(0, max);

export async function sendContact(_prev: FormState, fd: FormData): Promise<FormState> {
  // Honeypot: bots fill the hidden field; pretend success.
  if (field(fd, "company", 100)) return { ok: true, message: "Thanks! We'll be in touch soon." };

  const values = {
    name: field(fd, "name", 100),
    email: field(fd, "email", 200),
    phone: field(fd, "phone", 30),
    plan: field(fd, "plan", 60),
    message: field(fd, "message", 4000),
  };
  const fail = (message: string): FormState => ({ ok: false, message, values });

  if (values.name.length < 2) return fail("Please enter your name.");
  if (!EMAIL_RE.test(values.email)) return fail("Please enter a valid email address.");
  if (values.message.length < 10) return fail("Please tell us a little more about your project.");
  if (!PLANS.includes(values.plan)) values.plan = "Not sure yet";

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isLimited(ip)) return fail("Too many requests. Please try again in a few minutes.");

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return fail("Email service isn't configured yet. Please try again later.");
  }

  // Plain-text body: user input is never interpreted as HTML.
  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "—"}`,
    `Interested in: ${values.plan}`,
    "",
    values.message,
  ].join("\n");

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to: TO,
      replyTo: values.email,
      subject: `New enquiry from ${values.name.replace(/[\r\n]+/g, " ")}`,
      text,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return fail("Couldn't send your message. Please try again.");
    }
  } catch (err) {
    console.error("[contact] send failed:", err);
    return fail("Couldn't send your message. Please try again.");
  }

  return { ok: true, message: "Thanks! Your message is on its way — we'll reply within 24–48 hours." };
}
