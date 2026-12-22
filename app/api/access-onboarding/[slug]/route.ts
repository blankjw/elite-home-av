import { NextRequest, NextResponse } from "next/server"
import type { OnboardingData } from "@/lib/onboarding-store"

export const dynamic = "force-dynamic"

const BACKEND_BASE = (
  process.env.ONBOARDING_BACKEND_URL ||
  "https://johns-mac-studio.tail66574e.ts.net:10000/onboarding"
).replace(/\/+$/, "")

function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
}

function sanitizeData(input: unknown): OnboardingData {
  const obj = (input && typeof input === "object" ? input : {}) as Record<string, unknown>
  const str = (v: unknown, max = 500) => (typeof v === "string" ? v.slice(0, max) : "")
  const rawEmployees = Array.isArray(obj.employees) ? obj.employees.slice(0, 200) : []

  const employees = rawEmployees.map((item, idx) => {
    const row = (item && typeof item === "object" ? item : {}) as Record<string, unknown>
    const role = row.role === "Admin" ? "Admin" : "Employee"
    const accessHours = row.accessHours === "Business Hours" ? "Business Hours" : "24/7"
    const intercomCalls = row.intercomCalls === "Yes" ? "Yes" : "No"
    const status =
      row.status === "Invite Sent" || row.status === "Active" ? row.status : "Pending"
    return {
      id: str(row.id, 64) || `emp-${idx + 1}`,
      firstName: str(row.firstName, 120),
      lastName: str(row.lastName, 120),
      email: str(row.email, 200),
      role,
      accessHours,
      intercomCalls,
      status,
    } as const
  })

  const rawMethods = Array.isArray(obj.unlockMethods) ? obj.unlockMethods : []
  const unlockMethods = rawMethods
    .filter((m): m is string => typeof m === "string")
    .map((m) => m.slice(0, 80))
    .slice(0, 10)

  return {
    siteName: str(obj.siteName, 160),
    contactName: str(obj.contactName, 160),
    contactEmail: str(obj.contactEmail, 200),
    contactPhone: str(obj.contactPhone, 60),
    contactIsAdmin: Boolean(obj.contactIsAdmin),
    doorMode: str(obj.doorMode, 160),
    businessHours: str(obj.businessHours, 160),
    intercomReceivers: str(obj.intercomReceivers, 300),
    unlockMethods,
    notes: str(obj.notes, 2000),
    employees: employees.map((e) => ({ ...e })),
  }
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug: rawSlug } = await context.params
    const slug = normalizeSlug(rawSlug)
    if (!slug) {
      return NextResponse.json({ error: "Invalid site." }, { status: 400 })
    }
    const upstream = await fetch(`${BACKEND_BASE}/api/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    })
    const json = await upstream.json()
    return NextResponse.json(json, {
      status: upstream.status,
      headers: { "Cache-Control": "no-store" },
    })
  } catch {
    return NextResponse.json(
      { error: "Unable to load onboarding data right now. Please try again in a moment." },
      { status: 502 }
    )
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug: rawSlug } = await context.params
    const slug = normalizeSlug(rawSlug)
    if (!slug) {
      return NextResponse.json({ error: "Invalid site." }, { status: 400 })
    }
    const body = await req.json()
    const clean = sanitizeData(body?.data ?? body)
    const upstream = await fetch(`${BACKEND_BASE}/api/${encodeURIComponent(slug)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: clean }),
      cache: "no-store",
    })
    const json = await upstream.json()
    return NextResponse.json(json, {
      status: upstream.status,
      headers: { "Cache-Control": "no-store" },
    })
  } catch {
    return NextResponse.json(
      { error: "Unable to save changes right now. Please try again in a moment." },
      { status: 502 }
    )
  }
}
