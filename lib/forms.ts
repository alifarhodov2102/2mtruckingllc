import { z } from "zod";
import { site } from "./site";

/* ------------------------------------------------------------------ helpers */
const required = (msg = "This field is required.") => z.string().trim().min(1, msg);
const phone = z
  .string()
  .trim()
  .refine((v) => /^[+()\-.\s\d]{7,20}$/.test(v) && v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number.");
const optionalPhone = z.union([z.literal(""), phone]);
const optionalEmail = z.union([z.literal(""), z.email("Please enter a valid email.")]);
// RHF gives checkbox groups as string[] — or `false` / a single string when nothing / one is ticked
const picks = z.preprocess(
  (v) => (Array.isArray(v) ? v : typeof v === "string" && v ? [v] : []),
  z.array(z.string()),
);

/* ------------------------------------------------------------------ driver application */
export const POSITIONS = ["Company Driver", "Owner Operator"] as const;

export const options = {
  contactMethod: ["Call", "Text", "WhatsApp", "Telegram"],
  cdlClass: ["Class A", "Class B", "CDL permit / in school"],
  experience: ["Less than 6 months", "6–12 months", "1–2 years", "2–5 years", "5+ years"],
  violations: ["None", "1", "2 or more"],
  start: ["Immediately", "Within 2 weeks", "Within a month", "Just exploring"],
  endorsements: ["Hazmat (H)", "Tanker (N)", "Doubles/Triples (T)", "TWIC card", "None"],
  equipment: ["Dry van", "Reefer", "Flatbed", "Tanker", "Power only"],
  route: ["OTR", "Regional", "Local"],
  trucksCount: ["1", "2–5", "6+"],
  trailer: ["Own dry van", "Own reefer", "Own flatbed", "Need a trailer / power only"],
  authority: ["No — want to lease on with 2M", "Yes — I have my own MC"],
  topic: ["A freight quote", "Broker / partnership", "Driver question", "Other"],
} as const;

export const driverSchema = z
  .object({
    position: z.enum(POSITIONS, { error: "Please choose a position." }),
    fullName: z.string().trim().min(2, "Please enter your full name."),
    phone,
    email: optionalEmail,
    location: required(),
    contactMethod: picks,
    cdlClass: required("Please select an option."),
    experience: required("Please select an option."),
    violations: required("Please select an option."),
    start: required("Please select an option."),
    endorsements: picks,
    equipment: picks,
    route: picks,
    truck: z.string().trim().optional(),
    trucksCount: z.string().optional(),
    trailer: z.string().optional(),
    authority: z.string().optional(),
    notes: z.string().trim().max(1000).optional(),
    consent: z.literal(true, { error: "Please agree so we can contact you." }),
    website: z.string().optional(), // honeypot
  })
  .superRefine((d, ctx) => {
    if (d.position !== "Owner Operator") return;
    const need = (key: "truck" | "trucksCount" | "trailer" | "authority", msg: string) => {
      if (!d[key]?.trim()) ctx.addIssue({ code: "custom", path: [key], message: msg });
    };
    need("truck", "Please enter your truck.");
    need("trucksCount", "Please select an option.");
    need("trailer", "Please select an option.");
    need("authority", "Please select an option.");
  });

export type DriverInput = z.input<typeof driverSchema>;
export type DriverData = z.output<typeof driverSchema>;

export function driverToFields(d: DriverData): [string, string][] {
  const owner = d.position === "Owner Operator";
  const rows: [string, string | string[] | undefined][] = [
    ["Position", d.position],
    ["Full name", d.fullName],
    ["Phone", d.phone],
    ["Email", d.email],
    ["City, State", d.location],
    ["Best way to reach you", d.contactMethod],
    ["CDL class", d.cdlClass],
    ["Driving experience", d.experience],
    ["Accidents / violations (last 3 years)", d.violations],
    ["When can you start?", d.start],
    ["Endorsements", d.endorsements],
    ["Equipment experience", d.equipment],
    ["Preferred route", d.route],
    ...(owner
      ? ([
          ["Truck", d.truck],
          ["How many trucks?", d.trucksCount],
          ["Trailer", d.trailer],
          ["Operating authority", d.authority],
        ] as [string, string | undefined][])
      : []),
    ["Notes", d.notes],
  ];
  return clean(rows);
}

/* ------------------------------------------------------------------ contact */
export const contactSchema = z.object({
  topic: required("Please select an option."),
  name: z.string().trim().min(2, "Please enter your name."),
  company: z.string().trim().optional(),
  email: z.email("Please enter a valid email."),
  phone: optionalPhone,
  pickup: z.string().trim().optional(),
  delivery: z.string().trim().optional(),
  message: z.string().trim().min(5, "Please write a short message.").max(1500),
  website: z.string().optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;

export function contactToFields(d: ContactData): [string, string][] {
  const quote = d.topic === "A freight quote";
  return clean([
    ["I need", d.topic],
    ["Your name", d.name],
    ["Company", d.company],
    ["Email", d.email],
    ["Phone", d.phone],
    ...(quote ? ([["Pickup", d.pickup], ["Delivery", d.delivery]] as [string, string | undefined][]) : []),
    ["Message", d.message],
  ]);
}

/* ------------------------------------------------------------------ submit */
function clean(rows: [string, string | string[] | undefined][]): [string, string][] {
  return rows
    .map(([k, v]) => [k, Array.isArray(v) ? v.join(", ") : (v ?? "").trim()] as [string, string])
    .filter(([, v]) => v.length > 0);
}

export class FormError extends Error {}

export async function sendForm(opts: {
  form: "driver_application" | "contact";
  fields: [string, string][];
  website?: string;
  startedAt: number;
}) {
  if (!site.formEndpoint) throw new FormError("not-configured");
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
    if (!res.ok || data.ok === false) throw new FormError(data.error ?? "failed");
  } finally {
    clearTimeout(timer);
  }
}
