export type LeadLang = "fr" | "ar";
export type LeadSlot = "matin" | "apres_midi" | "indifferent";
export type LeadCity = "casablanca" | "autre";
export type LeadGoal = "metier" | "complement" | "renseignement";

export interface LeadInput {
  first_name: string;
  phone: string;
  email?: string;
  city: LeadCity;
  slot: LeadSlot;
  goal: LeadGoal;
  consent: boolean;
  lang: LeadLang;
  source: string;
  event_id: string;
  fbp?: string;
  fbc?: string;
  website?: string;
}

const SLOTS: LeadSlot[] = ["matin", "apres_midi", "indifferent"];
const CITIES: LeadCity[] = ["casablanca", "autre"];
const GOALS: LeadGoal[] = ["metier", "complement", "renseignement"];

export function normalize_phone(raw: string): string | null {
  const latin = raw.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  let digits = latin.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("2120") && digits.length === 13) digits = `212${digits.slice(4)}`;
  if (digits.length === 10 && digits.startsWith("0")) digits = `212${digits.slice(1)}`;
  else if (digits.length === 9) digits = `212${digits}`;
  return /^212[5-7]\d{8}$/.test(digits) ? digits : null;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function parse_lead(body: unknown): LeadInput | null {
  if (typeof body !== "object" || body === null) return null;
  const raw = body as Record<string, unknown>;
  const first_name = clean(raw.first_name, 60);
  const phone = normalize_phone(clean(raw.phone, 30));
  const email_raw = clean(raw.email, 120).toLowerCase();
  const email = EMAIL_PATTERN.test(email_raw) ? email_raw : undefined;
  const city = CITIES.find((c) => c === raw.city);
  const slot = SLOTS.find((s) => s === raw.slot);
  const goal = GOALS.find((g) => g === raw.goal) ?? "renseignement";
  const lang: LeadLang = raw.lang === "ar" ? "ar" : "fr";
  const event_id = clean(raw.event_id, 64);
  if (!first_name || !phone || !city || !slot || !event_id) return null;
  return {
    first_name,
    phone,
    email,
    city,
    slot,
    goal,
    consent: true,
    lang,
    source: clean(raw.source, 40),
    event_id,
    fbp: clean(raw.fbp, 120) || undefined,
    fbc: clean(raw.fbc, 200) || undefined,
    website: clean(raw.website, 50) || undefined,
  };
}

export function is_qualified(lead: LeadInput): boolean {
  return lead.city === "casablanca";
}
