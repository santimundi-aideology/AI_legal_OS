"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import { users, organizations } from "./mock-data"
import type { User, Organization } from "./types"

// Extended demo user with additional info
export interface DemoUser extends User {
  initials: string
  title: string
  organization: Organization
}

// Define titles for each user
const userTitles: Record<string, string> = {
  "user-1": "General Counsel",
  "user-2": "Senior Legal Counsel",
  "user-3": "Legal Counsel",
  "user-4": "Business Development Manager",
  "user-5": "Legal Analyst",
  "user-6": "Corporate Counsel",
  "user-7": "Operations Director",
  "user-8": "Associate Counsel",
  "user-9": "VP of Legal",
  "user-10": "Legal Intern",
}

// Map users to their organizations
const userOrgMap: Record<string, string> = {
  "user-1": "org-1", // Meridian
  "user-2": "org-1",
  "user-3": "org-1",
  "user-4": "org-1",
  "user-5": "org-1",
  "user-6": "org-3", // Northstar
  "user-7": "org-3",
  "user-8": "org-2", // Atlas
  "user-9": "org-3",
  "user-10": "org-1",
}

// Build demo users with all info
export const demoUsers: DemoUser[] = users.map((user) => {
  const nameParts = user.name.split(" ")
  const initials = nameParts.map((n) => n[0]).join("")
  const org = organizations.find((o) => o.id === userOrgMap[user.id]) || organizations[0]

  return {
    ...user,
    initials,
    title: userTitles[user.id] || "Team Member",
    organization: org,
  }
})

// Group users by organization for the picker
export const demoUsersByOrg = organizations.map((org) => ({
  organization: org,
  users: demoUsers.filter((u) => u.organization.id === org.id),
}))

interface DemoUserContextValue {
  currentUser: DemoUser
  setCurrentUser: (user: DemoUser) => void
  allUsers: DemoUser[]
  usersByOrg: typeof demoUsersByOrg
}

const STORAGE_KEY = "legalos-demo-user"

// Default to Sarah Chen (the General Counsel)
const defaultUser = demoUsers.find((u) => u.id === "user-1") || demoUsers[0]

const DemoUserContext = createContext<DemoUserContextValue | null>(null)

export function DemoUserProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUserState] = useState<DemoUser>(defaultUser)
  const [isHydrated, setIsHydrated] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const userId = JSON.parse(stored) as string
        const user = demoUsers.find((u) => u.id === userId)
        if (user) {
          setCurrentUserState(user)
        }
      }
    } catch {
      // Ignore localStorage errors
    }
    setIsHydrated(true)
  }, [])

  const setCurrentUser = useCallback((user: DemoUser) => {
    setCurrentUserState(user)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user.id))
    } catch {
      // Ignore localStorage errors
    }
  }, [])

  // Don't render children until hydrated to avoid hydration mismatch
  if (!isHydrated) {
    return null
  }

  return (
    <DemoUserContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        allUsers: demoUsers,
        usersByOrg: demoUsersByOrg,
      }}
    >
      {children}
    </DemoUserContext.Provider>
  )
}

export function useDemoUser() {
  const context = useContext(DemoUserContext)
  if (!context) {
    throw new Error("useDemoUser must be used within a DemoUserProvider")
  }
  return context
}

// Helper to get role badge color
export function getRoleBadgeColor(role: User["role"]): string {
  switch (role) {
    case "admin":
      return "bg-violet-500/10 text-violet-600 border-violet-200"
    case "legal":
      return "bg-blue-500/10 text-blue-600 border-blue-200"
    case "business-reviewer":
      return "bg-amber-500/10 text-amber-600 border-amber-200"
    case "read-only":
      return "bg-slate-500/10 text-slate-600 border-slate-200"
    default:
      return "bg-gray-500/10 text-gray-600 border-gray-200"
  }
}

// Helper to format role display name
export function formatRoleName(role: User["role"]): string {
  switch (role) {
    case "admin":
      return "Admin"
    case "legal":
      return "Legal"
    case "business-reviewer":
      return "Business"
    case "read-only":
      return "View Only"
    default:
      return role
  }
}

