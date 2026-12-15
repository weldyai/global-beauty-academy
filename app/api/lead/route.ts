import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import { is_qualified, normalize_phone, parse_lead, type LeadInput } from "@/lib/lead";

const DEFAULT_PIXEL_ID = "1125095737009317";
const GRAPH_VERSION = process.env.META_GRAPH_VERSION ?? "v23.0";
const TIMEOUT_MS = 4000;
const SHEET_TIMEOUT_MS = 9000;

function sha256(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

async function send_meta_event(lead: LeadInput, request: NextRequest): Promise<void> {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return;
  const pixel_id = process.env.META_PIXEL_ID ?? DEFAULT_PIXEL_ID;
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: lead.event_id,
        action_source: "website",
        event_source_url: request.headers.get("referer") ?? undefined,
        user_data: {
          ph: [sha256(lead.phone)],
          em: lead.email ? [sha256(lead.email)] : undefined,
          fn: [sha256(lead.first_name)],
          ct: [sha256("casablanca")],
          country: [sha256("ma")],
          client_ip_address: ip,
          client_user_agent: request.headers.get("user-agent") ?? undefined,
          fbp: lead.fbp,
          fbc: lead.fbc,
        },
        custom_data: { content_name: lead.source, lead_slot: lead.slot, lead_goal: lead.goal },
      },
    ],
  };
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE;
  const response = await fetch(
    `https://graph.facebook.com/${GRAPH_VERSION}/${pixel_id}/events?access_token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
  const body = await response.text();
  if (!response.ok) console.error("meta_capi_error", response.status, body);
  else console.log("meta_capi_ok", response.status, body.slice(0, 300));
}

async function send_to_sheet(lead: LeadInput, qualified: boolean): Promise<void> {
  const url = process.env.LEADS_SHEET_WEBHOOK_URL;
  if (!url) throw new Error(`sheet_webhook_missing event_id=${lead.event_id}`);
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      received_at: new Date().toISOString(),
      status: qualified ? "qualifiee" : "hors_zone",
      source: lead.source,
      lang: lead.lang,
      first_name: lead.first_name,
      phone: lead.phone,
      email: lead.email ?? "",
      city: lead.city,
      slot: lead.slot,
      goal: lead.goal,
      event_id: lead.event_id,
    }),
    signal: AbortSignal.timeout(SHEET_TIMEOUT_MS),
  });
  const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!response.ok || !result?.ok) {
    throw new Error(`sheet_webhook_error status=${response.status} error=${result?.error ?? "unknown"} event_id=${lead.event_id}`);
  }
}

export async function POST(request: NextRequest) {
  const body: unknown = await request.json().catch(() => null);
  const lead = parse_lead(body);
  if (!lead) {
    const raw_phone = typeof body === "object" && body !== null ? String((body as Record<string, unknown>).phone ?? "") : "";
    return Response.json({ ok: false, error: normalize_phone(raw_phone) ? "invalid" : "phone" }, { status: 400 });
  }
  if (lead.website) {
    console.warn("lead_honeypot", lead.event_id);
    return Response.json({ ok: true, qualified: false });
  }

  const qualified = is_qualified(lead);
  const tasks = [send_to_sheet(lead, qualified)];
  if (qualified) tasks.push(send_meta_event(lead, request));
  const results = await Promise.allSettled(tasks);
  results.forEach((result) => {
    if (result.status === "rejected") console.error("lead_task_error", result.reason);
  });
  if (results[0].status === "rejected") return Response.json({ ok: false, error: "save" }, { status: 502 });

  return Response.json({ ok: true, qualified });
}
