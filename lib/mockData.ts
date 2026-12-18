const USERS_KEY = "creators.demo.users"
const PROFILES_KEY = "creators.demo.profiles"
const SESSION_KEY = "creators.demo.session"

export interface WebsiteTheme {
  color: "purple" | "charcoal" | "orange" | "red"
  font: "geist" | "figtree" | "dm-sans" | "urbanist"
}

export interface CreatorProfile {
  id: string
  email?: string
  phone?: string
  firstName: string
  lastName: string
  username: string
  avatarUrl: string
  websiteTheme?: WebsiteTheme
  createdAt: string
}

export const DEMO_USER = { email: "aanya@example.com", password: "Creator@123" }

export const DEMO_PROFILE: CreatorProfile = {
  id: "demo-aanya",
  email: DEMO_USER.email,
  firstName: "Aanya",
  lastName: "Kapoor",
  username: "aanya",
  avatarUrl: "",
  createdAt: "2026-01-01T00:00:00.000Z",
}

export const DEMO_OTP = "482916"

const RESERVED_USERNAMES = new Set([
  "aanya",
  "admin",
  "creator",
  "creators",
  "support",
  "help",
  "about",
  "login",
  "signup",
])

const normalize = (value: string) => value.trim().toLowerCase()

function isBrowser() {
  return typeof window !== "undefined" && typeof localStorage !== "undefined"
}

function readUsers(): Record<string, string> {
  if (!isBrowser()) return {}
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "{}")
  } catch {
    return {}
  }
}

function writeUsers(users: Record<string, string>) {
  if (!isBrowser()) return
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  } catch {
  }
}

function readProfiles(): CreatorProfile[] {
  if (!isBrowser()) return []
  try {
    const parsed = JSON.parse(localStorage.getItem(PROFILES_KEY) ?? "[]")
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeProfiles(profiles: CreatorProfile[]) {
  if (!isBrowser()) return
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles))
  } catch {
  }
}

async function hash(value: string) {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
  }
  return btoa(unescape(encodeURIComponent(value)))
}

export function emailExists(email: string) {
  const key = normalize(email)
  return key === DEMO_USER.email || key in readUsers()
}

export async function checkPassword(email: string, password: string) {
  const key = normalize(email)
  if (key === DEMO_USER.email) return password === DEMO_USER.password
  const stored = readUsers()[key]
  return !!stored && stored === (await hash(password))
}

export async function registerUser(email: string, password: string) {
  const users = readUsers()
  users[normalize(email)] = await hash(password)
  writeUsers(users)
}

export function getCreatorProfileByEmail(email: string): CreatorProfile | null {
  const key = normalize(email)
  if (key === DEMO_USER.email) return DEMO_PROFILE
  return readProfiles().find((p) => p.email && normalize(p.email) === key) ?? null
}

export function getCreatorProfileByPhone(phone: string): CreatorProfile | null {
  const clean = phone.replace(/\D/g, "")
  return readProfiles().find((p) => p.phone === clean) ?? null
}

export function isUsernameTaken(username: string): boolean {
  const key = normalize(username)
  if (!key) return false
  if (RESERVED_USERNAMES.has(key)) return true
  return readProfiles().some((p) => normalize(p.username) === key)
}

export function suggestUsernames(
  firstName: string,
  lastName: string,
  baseUsername: string
): string[] {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "")
  const first = clean(firstName) || clean(baseUsername) || "creator"
  const last = clean(lastName)
  const base = clean(baseUsername) || first

  const candidates = [
    last ? `${first}${last}` : `${base}official`,
    last ? `${first}.${last.slice(0, 1)}` : `${base}.app`,
    `the${first}`,
    `${base}01`,
    `${first}_creates`,
  ].filter((c) => c.length >= 3 && c.length <= 24)

  const unique: string[] = []
  for (const candidate of candidates) {
    if (!unique.includes(candidate) && !isUsernameTaken(candidate)) {
      unique.push(candidate)
    }
    if (unique.length === 3) break
  }

  let suffix = 2
  while (unique.length < 3 && suffix < 100) {
    const fallback = `${base}${suffix}`
    if (!unique.includes(fallback) && !isUsernameTaken(fallback)) {
      unique.push(fallback)
    }
    suffix += 1
  }

  return unique
}

export function saveCreatorProfile(
  input: Omit<CreatorProfile, "id" | "createdAt">
): CreatorProfile {
  const profiles = readProfiles()
  const profile: CreatorProfile = {
    ...input,
    username: normalize(input.username),
    email: input.email ? normalize(input.email) : undefined,
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `creator-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }

  const next = profiles.filter(
    (p) =>
      !(
        (profile.email && p.email === profile.email) ||
        (profile.phone && p.phone === profile.phone)
      )
  )
  next.push(profile)
  writeProfiles(next)
  return profile
}

export function updateCreatorTheme(
  profileId: string,
  websiteTheme: WebsiteTheme
): CreatorProfile | null {
  const profiles = readProfiles()
  const idx = profiles.findIndex((p) => p.id === profileId)
  if (idx !== -1) {
    profiles[idx] = { ...profiles[idx], websiteTheme }
    writeProfiles(profiles)
    return profiles[idx]
  }
  return null
}

export function getCurrentSession(): CreatorProfile | null {
  if (!isBrowser()) return null
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as CreatorProfile) : null
  } catch {
    return null
  }
}

export function setCurrentSession(profile: CreatorProfile | null) {
  if (!isBrowser()) return
  try {
    if (profile) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(profile))
    } else {
      localStorage.removeItem(SESSION_KEY)
    }
  } catch {
  }
}
