import { Pool } from "pg"
import fs from "node:fs/promises"
import path from "node:path"

export type EmployeeStatus = "Pending" | "Invite Sent" | "Active"

export type EmployeeRow = {
  id: string
  firstName: string
  lastName: string
  email: string
  role: "Employee" | "Admin"
  accessHours: "24/7" | "Business Hours"
  intercomCalls: "No" | "Yes"
  status: EmployeeStatus
}

export type OnboardingData = {
  siteName: string
  contactName: string
  contactEmail: string
  contactPhone: string
  contactIsAdmin: boolean
  doorMode: string
  businessHours: string
  intercomReceivers: string
  unlockMethods: string[]
  notes: string
  employees: EmployeeRow[]
}

export type OnboardingRecord = {
  slug: string
  data: OnboardingData
  updatedAt: string
  storage: "postgres" | "local-file"
}

type DbRow = {
  slug: string
  access_code: string
  data: OnboardingData
  updated_at: string | Date
}

const DEFAULT_SITE_CODES: Record<string, { siteName: string; code: string }> = {
  "aspire-2b": {
    siteName: "Aspire 2B",
    code: process.env.ASPIRE_2B_ACCESS_CODE || "739412",
  },
}

let pool: Pool | null = null
let schemaReady: Promise<void> | null = null

function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
    })
  }
  return pool
}

async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = getPool()
      .query(`
        CREATE TABLE IF NOT EXISTS access_onboarding_sites (
          slug TEXT PRIMARY KEY,
          access_code TEXT NOT NULL,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `)
      .then(() => undefined)
      .catch((err: unknown) => {
        schemaReady = null
        throw err
      })
  }
  return schemaReady
}

function defaultData(siteName: string): OnboardingData {
  return {
    siteName,
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    contactIsAdmin: true,
    doorMode: "Locked 24/7 (app, PIN, or card required)",
    businessHours: "Mon-Fri 8:00 AM - 5:00 PM",
    intercomReceivers: "",
    unlockMethods: ["UniFi Endpoint Mobile App", "Personal PIN Code"],
    notes: "",
    employees: [
      {
        id: "emp-1",
        firstName: "",
        lastName: "",
        email: "",
        role: "Employee",
        accessHours: "24/7",
        intercomCalls: "No",
        status: "Pending",
      },
    ],
  }
}

export function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64)
}

function getExpectedCode(slug: string): string | null {
  const envMapRaw = process.env.ONBOARDING_SITE_CODES
  if (envMapRaw) {
    try {
      const parsed = JSON.parse(envMapRaw) as Record<string, string>
      if (parsed[slug]) return String(parsed[slug])
    } catch {
      // Ignore malformed env JSON and fall back to defaults
    }
  }
  return DEFAULT_SITE_CODES[slug]?.code ?? null
}

function isAdminCode(code: string): boolean {
  const admin = process.env.ONBOARDING_ADMIN_CODE
  return Boolean(admin && code && code === admin)
}

function usePostgres(): boolean {
  return Boolean(process.env.DATABASE_URL)
}

function allowLocalFile(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.ONBOARDING_ALLOW_LOCAL_FILE === "true"
}

const LOCAL_FILE_PATH = path.join(process.cwd(), ".data", "access-onboarding.json")

type LocalStoreShape = Record<
  string,
  { accessCode: string; data: OnboardingData; updatedAt: string }
>

async function readLocalStore(): Promise<LocalStoreShape> {
  try {
    const raw = await fs.readFile(LOCAL_FILE_PATH, "utf8")
    return JSON.parse(raw) as LocalStoreShape
  } catch {
    return {}
  }
}

async function writeLocalStore(store: LocalStoreShape): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true })
  await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify(store, null, 2), "utf8")
}

export class OnboardingStoreError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export async function getOnboardingSite(slugRaw: string, code: string): Promise<OnboardingRecord> {
  const slug = normalizeSlug(slugRaw)
  if (!slug) throw new OnboardingStoreError(400, "Invalid site identifier.")
  const cleanCode = code.trim()
  if (!cleanCode) throw new OnboardingStoreError(401, "Access code is required.")

  if (usePostgres()) {
    await ensureSchema()
    const res = await getPool().query<DbRow>(
      "SELECT slug, access_code, data, updated_at FROM access_onboarding_sites WHERE slug = $1",
      [slug]
    )

    if (res.rows.length > 0) {
      const row = res.rows[0]
      if (row.access_code !== cleanCode && !isAdminCode(cleanCode)) {
        throw new OnboardingStoreError(403, "Invalid access code.")
      }
      return {
        slug: row.slug,
        data: row.data as OnboardingData,
        updatedAt: new Date(row.updated_at).toISOString(),
        storage: "postgres",
      }
    }

    const expected = getExpectedCode(slug)
    if (!expected || (cleanCode !== expected && !isAdminCode(cleanCode))) {
      throw new OnboardingStoreError(403, "Site not found or invalid access code.")
    }

    const initial = defaultData(DEFAULT_SITE_CODES[slug]?.siteName || slug)
    const inserted = await getPool().query<DbRow>(
      `INSERT INTO access_onboarding_sites (slug, access_code, data)
       VALUES ($1, $2, $3::jsonb)
       ON CONFLICT (slug) DO UPDATE SET slug = EXCLUDED.slug
       RETURNING slug, data, updated_at`,
      [slug, expected, JSON.stringify(initial)]
    )
    const row = inserted.rows[0]
    return {
      slug: row.slug,
      data: row.data as OnboardingData,
      updatedAt: new Date(row.updated_at).toISOString(),
      storage: "postgres",
    }
  }

  if (!allowLocalFile()) {
    throw new OnboardingStoreError(
      503,
      "Live database storage is not connected yet. Connect Neon Postgres (DATABASE_URL) in Vercel Storage to enable saving."
    )
  }

  const store = await readLocalStore()
  const existing = store[slug]
  if (existing) {
    if (existing.accessCode !== cleanCode && !isAdminCode(cleanCode)) {
      throw new OnboardingStoreError(403, "Invalid access code.")
    }
    return {
      slug,
      data: existing.data,
      updatedAt: existing.updatedAt,
      storage: "local-file",
    }
  }

  const expected = getExpectedCode(slug)
  if (!expected || (cleanCode !== expected && !isAdminCode(cleanCode))) {
    throw new OnboardingStoreError(403, "Site not found or invalid access code.")
  }

  const initial = defaultData(DEFAULT_SITE_CODES[slug]?.siteName || slug)
  const updatedAt = new Date().toISOString()
  store[slug] = { accessCode: expected, data: initial, updatedAt }
  await writeLocalStore(store)
  return { slug, data: initial, updatedAt, storage: "local-file" }
}

export async function saveOnboardingSite(
  slugRaw: string,
  code: string,
  data: OnboardingData
): Promise<OnboardingRecord> {
  const slug = normalizeSlug(slugRaw)
  if (!slug) throw new OnboardingStoreError(400, "Invalid site identifier.")
  const cleanCode = code.trim()
  if (!cleanCode) throw new OnboardingStoreError(401, "Access code is required.")

  if (usePostgres()) {
    await ensureSchema()
    const existing = await getPool().query<Pick<DbRow, "access_code">>(
      "SELECT access_code FROM access_onboarding_sites WHERE slug = $1",
      [slug]
    )

    let targetCode = existing.rows[0]?.access_code as string | undefined
    if (targetCode) {
      if (targetCode !== cleanCode && !isAdminCode(cleanCode)) {
        throw new OnboardingStoreError(403, "Invalid access code.")
      }
    } else {
      const expected = getExpectedCode(slug)
      if (!expected || (cleanCode !== expected && !isAdminCode(cleanCode))) {
        throw new OnboardingStoreError(403, "Site not found or invalid access code.")
      }
      targetCode = expected
    }

    const saved = await getPool().query<DbRow>(
      `INSERT INTO access_onboarding_sites (slug, access_code, data, updated_at)
       VALUES ($1, $2, $3::jsonb, NOW())
       ON CONFLICT (slug) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
       RETURNING slug, data, updated_at`,
      [slug, targetCode, JSON.stringify(data)]
    )
    const row = saved.rows[0]
    return {
      slug: row.slug,
      data: row.data as OnboardingData,
      updatedAt: new Date(row.updated_at).toISOString(),
      storage: "postgres",
    }
  }

  if (!allowLocalFile()) {
    throw new OnboardingStoreError(
      503,
      "Live database storage is not connected yet. Connect Neon Postgres (DATABASE_URL) in Vercel Storage to enable saving."
    )
  }

  const store = await readLocalStore()
  const existing = store[slug]
  let targetCode = existing?.accessCode
  if (targetCode) {
    if (targetCode !== cleanCode && !isAdminCode(cleanCode)) {
      throw new OnboardingStoreError(403, "Invalid access code.")
    }
  } else {
    const expected = getExpectedCode(slug)
    if (!expected || (cleanCode !== expected && !isAdminCode(cleanCode))) {
      throw new OnboardingStoreError(403, "Site not found or invalid access code.")
    }
    targetCode = expected
  }

  const updatedAt = new Date().toISOString()
  store[slug] = { accessCode: targetCode, data, updatedAt }
  await writeLocalStore(store)
  return { slug, data, updatedAt, storage: "local-file" }
}
