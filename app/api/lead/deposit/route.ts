import { createHash, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

const DEFAULT_PIXEL_ID = "1125095737009317";
const GRAPH_VERSION = process.env.META_GRAPH_VERSION ?? "v23.0";
const TIMEOUT_MS = 4000;

type DepositInput = {
  event_id: string;
  phone: string;
  first_name: string;
  email?: string;
  amount_dh: number;
  source?: string;
};

function sha256(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

function is_authorized(request: NextRequest): boolean {
  const expected = process.env.LEADS_DEPOSIT_SECRET;
  const received = request.headers.get("x-deposit-secret") ?? "";
  if (!expected || received.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(received), Buffer.from(expected));
}

function parse_deposit(raw: unknown): DepositInput | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as Record<string, unknown>;
  const event_id = String(data.event_id ?? "").trim().slice(0, 80);
  const phone = String(data.phone ?? "").replace(/\D/g, "");
  const first_name = String(data.first_name ?? "").trim().slice(0, 60);
  const email = String(data.email ?? "").trim().slice(0, 120);
  const amount_dh = Number(data.amount_dh);
  const source = String(data.source ?? "").trim().slice(0, 40);
  if (!event_id || phone.length < 9 || !first_name || !Number.isFinite(amount_dh) || amount_dh <= 0) return null;
  return { event_id, phone, first_name, email: email || undefined, amount_dh, source: source || undefined };
}

export async function POST(request: NextRequest) {
  if (!is_authorized(request)) return Response.json({ ok: false }, { status: 401 });
  const deposit = parse_deposit(await request.json().catch(() => null));
  if (!deposit) return Response.json({ ok: false }, { status: 400 });

  const token = process.env.META_CAPI_TOKEN;
  if (!token) return Response.json({ ok: false, error: "no_token" }, { status: 503 });
  const pixel_id = process.env.META_PIXEL_ID ?? DEFAULT_PIXEL_ID;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: "Purchase",
        event_time: Math.floor(Date.now() / 1000),
        event_id: `${deposit.event_id}-acompte`,
        action_source: "system_generated",
        user_data: {
          ph: [sha256(deposit.phone)],
          em: deposit.email ? [sha256(deposit.email)] : undefined,
          fn: [sha256(deposit.first_name)],
          ct: [sha256("casablanca")],
          country: [sha256("ma")],
        },
        custom_data: { value: deposit.amount_dh, currency: "MAD", content_name: "acompte_formation", lead_source: deposit.source },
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
  if (!response.ok) {
    console.error("meta_capi_deposit_error", response.status, body);
    return Response.json({ ok: false }, { status: 502 });
  }
  console.log("meta_capi_deposit_ok", response.status, body.slice(0, 300));
  return Response.json({ ok: true });
}
