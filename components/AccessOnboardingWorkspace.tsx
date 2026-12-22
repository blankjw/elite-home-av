"use client"

import { FormEvent, Suspense, useCallback, useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { track } from "@vercel/analytics"
import { CONTACT } from "@/lib/site"
import type { EmployeeRow, EmployeeStatus, OnboardingData } from "@/lib/onboarding-store"

const UNLOCK_METHOD_OPTIONS = [
  "UniFi Endpoint Mobile App",
  "Personal PIN Code",
  "NFC Keycard / Key Fob",
  "Face Unlock",
] as const

const DOOR_MODES = [
  "Locked 24/7 (app, PIN, or card required)",
  "Unlocked during business hours, locked after hours",
  "Custom schedule (describe in notes)",
] as const

const STATUS_OPTIONS: EmployeeStatus[] = ["Pending", "Invite Sent", "Active"]

function csvEscape(value: string): string {
  const clean = value.replace(/\r?\n/g, " ").trim()
  if (/[",]/.test(clean)) return `"${clean.replace(/"/g, '""')}"`
  return clean
}

function buildRosterCsv(rows: EmployeeRow[]): string {
  const header = "First Name,Last Name,Email,Role,Access Hours,Intercom Calls,Status"
  const lines = rows.map((r) =>
    [r.firstName, r.lastName, r.email, r.role, r.accessHours, r.intercomCalls, r.status]
      .map(csvEscape)
      .join(",")
  )
  return [header, ...lines].join("\n")
}

function formatCentralTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

function makeEmployeeRow(): EmployeeRow {
  return {
    id: `emp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    firstName: "",
    lastName: "",
    email: "",
    role: "Employee",
    accessHours: "24/7",
    intercomCalls: "No",
    status: "Pending",
  }
}

function AccessOnboardingWorkspaceInner({ slug }: { slug: string }) {
  const params = useSearchParams()
  const storageKey = `ehav_onboarding_code_${slug}`

  const [codeInput, setCodeInput] = useState("")
  const [activeCode, setActiveCode] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [notice, setNotice] = useState("")
  const [updatedAt, setUpdatedAt] = useState<string | null>(null)
  const [data, setData] = useState<OnboardingData | null>(null)

  const loadWorkspace = useCallback(
    async (codeToTry: string) => {
      const clean = codeToTry.trim()
      if (!clean) return
      setLoading(true)
      setError("")
      setNotice("")
      try {
        const res = await fetch(`/api/access-onboarding/${encodeURIComponent(slug)}`, {
          headers: { "x-access-code": clean },
          cache: "no-store",
        })
        const json = await res.json()
        if (!res.ok) {
          throw new Error(json?.error || "Could not unlock this site.")
        }
        setActiveCode(clean)
        setData(json.data)
        setUpdatedAt(json.updatedAt)
        try {
          sessionStorage.setItem(storageKey, clean)
        } catch {
          // Ignore storage restrictions
        }
      } catch (err) {
        setActiveCode(null)
        setData(null)
        setError(err instanceof Error ? err.message : "Could not unlock this site.")
      } finally {
        setLoading(false)
      }
    },
    [slug, storageKey]
  )

  useEffect(() => {
    const queryCode = params.get("code")
    if (queryCode) {
      setCodeInput(queryCode)
      void loadWorkspace(queryCode)
      return
    }
    try {
      const saved = sessionStorage.getItem(storageKey)
      if (saved) {
        setCodeInput(saved)
        void loadWorkspace(saved)
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [params, storageKey, loadWorkspace])

  const filledEmployees = useMemo(
    () =>
      (data?.employees || []).filter(
        (e) => e.firstName.trim() || e.lastName.trim() || e.email.trim()
      ),
    [data]
  )

  function updateField<K extends keyof OnboardingData>(key: K, value: OnboardingData[K]) {
    setData((prev) => (prev ? { ...prev, [key]: value } : prev))
    setNotice("")
  }

  function toggleUnlockMethod(method: string) {
    if (!data) return
    const next = data.unlockMethods.includes(method)
      ? data.unlockMethods.filter((m) => m !== method)
      : [...data.unlockMethods, method]
    updateField("unlockMethods", next)
  }

  function updateEmployee(id: string, field: keyof Omit<EmployeeRow, "id">, value: string) {
    if (!data) return
    updateField(
      "employees",
      data.employees.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    )
  }

  function addEmployeeRow() {
    if (!data) return
    updateField("employees", [...data.employees, makeEmployeeRow()])
  }

  function removeEmployeeRow(id: string) {
    if (!data || data.employees.length <= 1) return
    updateField(
      "employees",
      data.employees.filter((row) => row.id !== id)
    )
  }

  function downloadCsv() {
    if (!data) return
    const csv = buildRosterCsv(filledEmployees)
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `${slug}-employee-roster.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function saveWorkspace(notifyElite: boolean) {
    if (!data || !activeCode) return
    setSaving(true)
    setError("")
    setNotice("")
    try {
      const res = await fetch(`/api/access-onboarding/${encodeURIComponent(slug)}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-access-code": activeCode,
        },
        body: JSON.stringify({ data }),
      })
      const json = await res.json()
      if (!res.ok) {
        throw new Error(json?.error || "Could not save changes.")
      }
      setData(json.data)
      setUpdatedAt(json.updatedAt)

      if (notifyElite) {
        const rosterSummary = filledEmployees
          .map(
            (r, i) =>
              `${i + 1}. ${r.firstName.trim()} ${r.lastName.trim()} <${r.email.trim()}> | ${r.role} | ${r.accessHours} | Intercom: ${r.intercomCalls} | Status: ${r.status}`
          )
          .join("\n")

        await fetch("https://formspree.io/f/mkjnaddb", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `UniFi Access Onboarding Updated: ${data.siteName || slug}`,
            form_type: "unifi_access_onboarding_update",
            site_slug: slug,
            site_name: data.siteName || slug,
            primary_contact: `${data.contactName} (${data.contactEmail}, ${data.contactPhone})`,
            employee_count: String(filledEmployees.length),
            employee_roster_summary: rosterSummary || "No employees entered yet",
            employee_roster_csv: buildRosterCsv(filledEmployees),
            notes: data.notes || "None",
          }),
        })
        track("access_onboarding_saved_and_notified", {
          slug,
          employee_count: filledEmployees.length,
        })
        setNotice("Saved! Your live page is updated and Elite Home AV has been notified.")
      } else {
        track("access_onboarding_saved", {
          slug,
          employee_count: filledEmployees.length,
        })
        setNotice("Saved! Anyone with this link and access code will see these updates immediately.")
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Could not save changes. Please try again or call ${CONTACT.phone}.`
      )
    } finally {
      setSaving(false)
    }
  }

  function handleUnlockSubmit(e: FormEvent) {
    e.preventDefault()
    void loadWorkspace(codeInput)
  }

  const fieldClass =
    "w-full bg-[#15171A] border border-[#2B2E33] rounded-none text-[#F4F1EA] placeholder-[#9C968B] px-3.5 py-2.5 text-sm focus:border-[#C4A267] focus:outline-none transition-colors"

  if (!data || !activeCode) {
    return (
      <div className="border-t border-[#31445A] pt-8 max-w-md">
        <p className="eyebrow mb-2">Step 2</p>
        <h2 className="text-2xl font-medium text-white">Unlock Live Onboarding Sheet</h2>
        <p className="mt-2 text-sm text-[#9BA7B5]">
          Enter the access code provided by Elite Home AV to view and update the employee roster for{" "}
          <span className="text-white font-medium">{slug}</span>.
        </p>

        {error ? (
          <p role="alert" className="mt-4 border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        ) : null}

        <form onSubmit={handleUnlockSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="accessCode" className="block text-xs text-[#9BA7B5] mb-2">
              Site Access Code
            </label>
            <input
              id="accessCode"
              type="password"
              required
              autoComplete="off"
              placeholder="Enter 6-digit code"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              className={fieldClass}
            />
          </div>
          <button type="submit" disabled={loading} className="e-button disabled:opacity-60">
            {loading ? "Unlocking..." : "Open Onboarding Sheet"}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="border-t border-[#31445A] pt-8 space-y-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Step 2 · Live Shared Sheet</p>
          <h2 className="text-2xl font-medium text-white">
            {data.siteName || slug} Onboarding Roster
          </h2>
          <p className="mt-1.5 text-sm text-[#9BA7B5]">
            Update this page anytime. Changes stay saved here so both your team and Elite Home AV always see the latest list.
          </p>
          {updatedAt ? (
            <p className="mt-2 text-xs text-[#C4A267]">
              Last saved: {formatCentralTime(updatedAt)} CT
            </p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void loadWorkspace(activeCode)}
            disabled={loading}
            className="border border-[#31445A] px-3.5 py-2 text-xs font-medium text-[#C3CCD7] hover:border-[#C4A267] hover:text-white transition-colors"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
          <button
            type="button"
            onClick={downloadCsv}
            className="border border-[#31445A] px-3.5 py-2 text-xs font-medium text-[#C3CCD7] hover:border-[#C4A267] hover:text-white transition-colors"
          >
            Download CSV
          </button>
        </div>
      </div>

      {error ? (
        <p role="alert" className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      ) : null}

      {notice ? (
        <p role="status" className="border border-[#C4A267]/50 bg-[#C4A267]/10 px-4 py-3 text-sm text-[#F4F1EA]">
          {notice}
        </p>
      ) : null}

      {/* 1. Business & Primary Contact */}
      <div className="space-y-5">
        <h3 className="text-base font-medium text-white border-b border-[#2B2E33] pb-2">
          1. Business &amp; Primary Contact
        </h3>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="siteName" className="block text-xs text-[#9BA7B5] mb-2">
              Business / Site Name
            </label>
            <input
              id="siteName"
              value={data.siteName}
              onChange={(e) => updateField("siteName", e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="contactName" className="block text-xs text-[#9BA7B5] mb-2">
              Office Manager / Primary Contact
            </label>
            <input
              id="contactName"
              placeholder="Full name"
              value={data.contactName}
              onChange={(e) => updateField("contactName", e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="contactEmail" className="block text-xs text-[#9BA7B5] mb-2">
              Contact Email
            </label>
            <input
              id="contactEmail"
              type="email"
              placeholder="manager@company.com"
              value={data.contactEmail}
              onChange={(e) => updateField("contactEmail", e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="contactPhone" className="block text-xs text-[#9BA7B5] mb-2">
              Contact Phone
            </label>
            <input
              id="contactPhone"
              type="tel"
              placeholder="(409) 555-0199"
              value={data.contactPhone}
              onChange={(e) => updateField("contactPhone", e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>
        <label className="inline-flex items-center gap-2.5 text-sm text-[#C3CCD7] cursor-pointer">
          <input
            type="checkbox"
            checked={data.contactIsAdmin}
            onChange={(e) => updateField("contactIsAdmin", e.target.checked)}
            className="h-4 w-4 accent-[#C4A267]"
          />
          Give this person UniFi Access Admin rights (can add/remove staff and adjust door schedules)
        </label>
      </div>

      {/* 2. Door Schedule & Unlock Preferences */}
      <div className="space-y-5">
        <h3 className="text-base font-medium text-white border-b border-[#2B2E33] pb-2">
          2. Door Schedule &amp; Unlock Preferences
        </h3>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="doorMode" className="block text-xs text-[#9BA7B5] mb-2">
              Front Door Lock Schedule
            </label>
            <select
              id="doorMode"
              value={data.doorMode}
              onChange={(e) => updateField("doorMode", e.target.value)}
              className={fieldClass}
            >
              {DOOR_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="businessHours" className="block text-xs text-[#9BA7B5] mb-2">
              Normal Business Hours
            </label>
            <input
              id="businessHours"
              placeholder="e.g. Mon-Fri 8:00 AM - 5:00 PM"
              value={data.businessHours}
              onChange={(e) => updateField("businessHours", e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="intercomReceivers" className="block text-xs text-[#9BA7B5] mb-2">
            Who should answer front door intercom / visitor calls?
          </label>
          <input
            id="intercomReceivers"
            placeholder="e.g. Front desk staff, office manager, or specific names"
            value={data.intercomReceivers}
            onChange={(e) => updateField("intercomReceivers", e.target.value)}
            className={fieldClass}
          />
        </div>

        <fieldset>
          <legend className="block text-xs text-[#9BA7B5] mb-2.5">
            Unlock methods to enable for staff
          </legend>
          <div className="grid sm:grid-cols-2 gap-3">
            {UNLOCK_METHOD_OPTIONS.map((method) => (
              <label
                key={method}
                className="flex items-center gap-2.5 border border-[#2B2E33] bg-[#15171A] px-3.5 py-2.5 text-sm text-[#C3CCD7] cursor-pointer hover:border-[#C4A267]/60 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={data.unlockMethods.includes(method)}
                  onChange={() => toggleUnlockMethod(method)}
                  className="h-4 w-4 accent-[#C4A267]"
                />
                {method}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* 3. Employee Roster */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2B2E33] pb-2">
          <div>
            <h3 className="text-base font-medium text-white">
              3. Employee Roster ({filledEmployees.length} listed)
            </h3>
            <p className="text-xs text-[#9BA7B5] mt-0.5">
              Add or edit staff anytime. Each email is where their UniFi Endpoint invite will be sent.
            </p>
          </div>
          <button
            type="button"
            onClick={addEmployeeRow}
            className="border border-[#C4A267] px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-[#C4A267] hover:bg-[#C4A267] hover:text-[#0B1526] transition-colors"
          >
            + Add Employee
          </button>
        </div>

        <div className="space-y-4">
          {data.employees.map((row, idx) => (
            <div
              key={row.id}
              className="border border-[#2B2E33] bg-[#11151B]/80 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-[#9BA7B5]">
                  Employee {idx + 1}
                </span>
                {data.employees.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => removeEmployeeRow(row.id)}
                    className="text-xs text-[#9BA7B5] hover:text-red-300 transition-colors"
                  >
                    Remove
                  </button>
                ) : null}
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-[#9BA7B5] mb-1">First Name</label>
                  <input
                    placeholder="First name"
                    value={row.firstName}
                    onChange={(e) => updateEmployee(row.id, "firstName", e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#9BA7B5] mb-1">Last Name</label>
                  <input
                    placeholder="Last name"
                    value={row.lastName}
                    onChange={(e) => updateEmployee(row.id, "lastName", e.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-[#9BA7B5] mb-1">Email (for invite)</label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    value={row.email}
                    onChange={(e) => updateEmployee(row.id, "email", e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] text-[#9BA7B5] mb-1">Role</label>
                  <select
                    value={row.role}
                    onChange={(e) => updateEmployee(row.id, "role", e.target.value)}
                    className={fieldClass}
                  >
                    <option value="Employee">Employee</option>
                    <option value="Admin">Admin (can manage users)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[#9BA7B5] mb-1">Access Hours</label>
                  <select
                    value={row.accessHours}
                    onChange={(e) => updateEmployee(row.id, "accessHours", e.target.value)}
                    className={fieldClass}
                  >
                    <option value="24/7">24/7 Access</option>
                    <option value="Business Hours">Business Hours Only</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[#9BA7B5] mb-1">Intercom Calls</label>
                  <select
                    value={row.intercomCalls}
                    onChange={(e) => updateEmployee(row.id, "intercomCalls", e.target.value)}
                    className={fieldClass}
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes (ring this person)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-[#9BA7B5] mb-1">Setup Status</label>
                  <select
                    value={row.status}
                    onChange={(e) => updateEmployee(row.id, "status", e.target.value)}
                    className={fieldClass}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addEmployeeRow}
          className="text-xs font-medium text-[#C4A267] hover:underline"
        >
          + Add another employee row
        </button>
      </div>

      {/* Additional Notes */}
      <div>
        <label htmlFor="notes" className="block text-xs text-[#9BA7B5] mb-2">
          Additional Notes (special schedules, cleaning crew, vendors, etc.)
        </label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Add any special access notes or updates here"
          value={data.notes}
          onChange={(e) => updateField("notes", e.target.value)}
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="button"
          disabled={saving}
          onClick={() => void saveWorkspace(true)}
          className="e-button disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save & Notify Elite Home AV"}
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={() => void saveWorkspace(false)}
          className="border border-[#C4A267] px-5 py-3 text-sm font-medium text-[#C4A267] hover:bg-[#C4A267] hover:text-[#0B1526] transition-colors disabled:opacity-60"
        >
          Save Changes Only
        </button>
      </div>
    </div>
  )
}

export default function AccessOnboardingWorkspace({ slug }: { slug: string }) {
  return (
    <Suspense fallback={<p className="text-sm text-[#9BA7B5]">Loading onboarding sheet...</p>}>
      <AccessOnboardingWorkspaceInner slug={slug} />
    </Suspense>
  )
}
