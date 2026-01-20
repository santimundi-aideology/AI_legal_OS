"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  FileText,
  Library,
  Brain,
  CheckSquare,
  Settings,
  Building2,
  Search,
  Bell,
  Menu,
  X,
  BarChart3,
  Command,
  MessageSquare,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { GlobalSearch } from "@/components/global-search"
import { Suspense } from "react"
import { DemoProvider } from "@/lib/demo-context"
import { DemoUserProvider, useDemoUser } from "@/lib/demo-user-context"
import { DemoGuideWidget } from "@/components/demo/demo-guide-widget"
import { DemoUploadModal } from "@/components/demo/demo-upload-modal"
import { SaveDecisionModal } from "@/components/demo/save-decision-modal"
import { DemoUserSwitcher } from "@/components/demo/demo-user-switcher"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Chat", href: "/chat", icon: MessageSquare, badge: 4 },
  { name: "Contracts", href: "/contracts", icon: FileText },
  { name: "Clause Library", href: "/clauses", icon: Library },
  { name: "Decision Memory", href: "/decisions", icon: Brain },
  { name: "Tasks", href: "/tasks", icon: CheckSquare },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoUserProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </DemoUserProvider>
  )
}

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { currentUser } = useDemoUser()
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <DemoProvider>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="flex h-screen overflow-hidden">
          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
          )}

          <aside
            className={cn(
              "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-300 ease-out lg:relative lg:translate-x-0",
              sidebarOpen ? "translate-x-0" : "-translate-x-full",
            )}
          >
            <div className="flex h-full flex-col">
              {/* Header - App name + logo */}
              <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                    <span className="text-sm font-bold text-primary-foreground">L</span>
                  </div>
                  <span className="text-lg font-serif font-medium tracking-tight">LegalOS</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent"
                  onClick={() => setSidebarOpen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Org Selector - shows current user's org */}
              <div className="p-4">
                <div className="flex w-full items-center justify-between rounded-md border border-sidebar-border bg-sidebar-accent/50 px-3 py-2.5 text-sm">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-sidebar-foreground/60" />
                    <span className="font-medium truncate">{currentUser.organization.name}</span>
                  </div>
                </div>
              </div>

              <nav className="flex-1 px-3 space-y-1">
                {navigation.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors duration-200",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-foreground font-medium"
                          : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                      )}
                    >
                      <item.icon className={cn("h-4 w-4", isActive && "text-primary")} />
                      <span className="flex-1">{item.name}</span>
                      {"badge" in item && item.badge && (
                        <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-medium text-primary-foreground">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </nav>

              {/* Footer - User switcher */}
              <div className="border-t border-sidebar-border p-2">
                <DemoUserSwitcher variant="sidebar" />
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex flex-1 flex-col overflow-hidden min-h-0">
            <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 px-4">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
                <Menu className="h-5 w-5" />
              </Button>

              <div className="flex-1">
                <Button
                  variant="outline"
                  className="relative h-9 w-full max-w-sm justify-start text-muted-foreground bg-transparent border-border/50 hover:border-border"
                  onClick={() => setSearchOpen(true)}
                >
                  <Search className="mr-2 h-4 w-4" />
                  <span className="text-sm">Search contracts, clauses, decisions...</span>
                  <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-xs sm:flex">
                    <Command className="h-3 w-3" />K
                  </kbd>
                </Button>
              </div>

              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-4 w-4" />
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                    3
                  </span>
                </Button>

                <DemoUserSwitcher variant="header" />
              </div>
            </header>

            {/* Page content */}
            <main className="flex-1 min-h-0 overflow-auto scrollbar-thin">{children}</main>
          </div>

          <GlobalSearch open={searchOpen} onOpenChange={setSearchOpen} />

          <DemoGuideWidget />
          <DemoUploadModal />
          <SaveDecisionModal />
        </div>
      </Suspense>
    </DemoProvider>
  )
}
