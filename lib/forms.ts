import { z } from "zod";
import { site } from "./site";
import { formatPhone, phoneDigits } from "./phone";

export const ROLES = ["Company Driver", "Owner Operator"] as const;
export type Role = (typeof ROLES)[number];
export const EXPERIENCE = ["New / under 1 yr", "1–2 yrs", "3–5 yrs", "5+ yrs"] as const;

const phone = z
  .string()
  .trim()
  .refine((v) => phoneDigits(v).length === 10, "Enter a 10-digit US phone number.")
  .transform(formatPhone);

/* ---------- Driver application: role, name, phone (+ optional experience) ---------- */
export const applySchema = z.object({
  role: z.enum(ROLES, { error: "Choose company driver or owner operator." }),
  name: z.string().trim().min(2, "Enter your name."),
  phone,
  experience: z.string().optional(),
  website: z.string().optional(), // honeypot
});
export type ApplyInput = z.input<typeof applySchema>;
export type ApplyData = z.output<typeof applySchema>;

// Labels must stay "Full name" / "Phone": the Worker checks them.
export const applyToFields = (d: ApplyData): [string, string][] =>
  clean([
    ["Position", d.role],
    ["Full name", d.name],
    ["Phone", d.phone],
    ["Experience", d.experience],
  ]);

/* ---------- Contact (shippers / brokers) ---------- */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.email("Enter a valid email."),
  phone: z.union([z.literal(""), phone]),
  message: z.string().trim().min(5, "Tell us a little about the load.").max(1500),
  website: z.string().optional(),
});
export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

// Labels must stay "Your name" / "Email": the Worker checks them.
export const contactToFields = (d: ContactData): [string, string][] =>
  clean([
    ["Your name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Message", d.message],
  ]);

/* ---------- send ---------- */
function clean(rows: [string, string | undefined][]): [string, string][] {
  return rows.map(([k, v]) => [k, (v ?? "").trim()] as [string, string]).filter(([, v]) => v);
}

export async function sendForm(opts: {
  form: "driver_application" | "contact";
  fields: [string, string][];
  website?: string;
  startedAt: number;
}) {
  if (!site.formEndpoint) throw new Error("not-configured");
  // The Worker ignores forms sent faster than 2.5 s (bots). Autofill can be that fast, so wait it out.
  const wait = 2600 - (Date.now() - opts.startedAt);
  if (wait > 0) await new Promise((r) => setTimeout(r, wait));
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15_000);
  try {
    const res = await fetch(site.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        form: opts.form,
        fields: opts.fields,
        page: window.location.href,
        website: opts.website ?? "",
        elapsed: Date.now() - opts.startedAt,
      }),
      signal: ctrl.signal,
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || data.ok === false) throw new Error(data.error ?? "failed");
  } finally {
    clearTimeout(timer);
  }
}
