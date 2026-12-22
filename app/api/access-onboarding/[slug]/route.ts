import { NextRequest, NextResponse } from "next/server"
import {
  getOnboardingSite,
  saveOnboardingSite,
  OnboardingStoreError,
  type OnboardingData,
} from "@/lib/onboarding-store"

export const dynamic = "force-dynamic"

function readCode(req: NextRequest): string {
  return (
    req.headers.get("x-access-code") ||
    req.nextUrl.searchParams.get("code") ||
    ""
  )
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
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params
    const record = await getOnboardingSite(slug, readCode(req))
    return NextResponse.json(record, {
      headers: { "Cache-Control": "no-store" },
    })
  } catch (err) {
    if (err instanceof OnboardingStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status })
    }
    return NextResponse.json({ error: "Unable to load onboarding data." }, { status: 500 })
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params
    const body = await req.json()
    const clean = sanitizeData(body?.data ?? body)
    const record = await saveOnboardingSite(slug, readCode(req), clean)
    return NextResponse.json(record, {
      headers: { "Cache-Control": "no-store" },
    })
  } catch (err) {
    if (err instanceof OnboardingStoreError) {
      return NextResponse.json({ error: err.message }, { status: err.status })
    }
    return NextResponse.json({ error: "Unable to save onboarding data." }, { status: 500 })
  }
}
