"use client"

import { Check, ChevronDown, Users, Building2, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu"
import {
  useDemoUser,
  formatRoleName,
  getRoleBadgeColor,
  type DemoUser,
} from "@/lib/demo-user-context"
import { Badge } from "@/components/ui/badge"

interface DemoUserSwitcherProps {
  variant?: "sidebar" | "header"
}

export function DemoUserSwitcher({ variant = "sidebar" }: DemoUserSwitcherProps) {
  const { currentUser, setCurrentUser, usersByOrg } = useDemoUser()

  if (variant === "header") {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="rounded-full">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-primary text-sm font-medium text-primary-foreground">
              {currentUser.initials}
            </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-80">
          <DropdownMenuLabel className="pb-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-primary text-sm font-semibold text-primary-foreground">
                {currentUser.initials}
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <span className="font-semibold">{currentUser.name}</span>
                <span className="text-xs text-muted-foreground truncate">{currentUser.email}</span>
                <div className="flex items-center gap-2 mt-1">
                  <Badge
                    variant="outline"
                    className={cn("text-[10px] px-1.5 py-0", getRoleBadgeColor(currentUser.role))}
                  >
                    {formatRoleName(currentUser.role)}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">{currentUser.title}</span>
                </div>
              </div>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <div className="px-2 py-1.5">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
              <Sparkles className="h-3 w-3" />
              Switch Demo User
            </div>
          </div>

          {usersByOrg.map((group) => (
            <DropdownMenuGroup key={group.organization.id}>
              <DropdownMenuLabel className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground">
                <Building2 className="h-3 w-3" />
                {group.organization.name}
              </DropdownMenuLabel>
              {group.users.map((user) => (
                <DemoUserMenuItem
                  key={user.id}
                  user={user}
                  isSelected={user.id === currentUser.id}
                  onSelect={setCurrentUser}
                />
              ))}
              <DropdownMenuSeparator />
            </DropdownMenuGroup>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  // Sidebar variant
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-sidebar-accent/50 transition-colors duration-200 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-primary text-sm font-semibold text-primary-foreground shrink-0">
            {currentUser.initials}
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-sm font-medium truncate">{currentUser.name}</span>
            <span className="text-xs text-sidebar-foreground/50 truncate">{currentUser.title}</span>
          </div>
          <ChevronDown className="h-4 w-4 text-sidebar-foreground/40 group-hover:text-sidebar-foreground/60 transition-colors" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="top" className="w-72">
        <DropdownMenuLabel className="pb-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            <span>Demo Users</span>
            <Badge variant="secondary" className="ml-auto text-[10px] px-1.5 py-0">
              {usersByOrg.reduce((acc, g) => acc + g.users.length, 0)} available
            </Badge>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <div className="max-h-[320px] overflow-y-auto">
          {usersByOrg.map((group) => (
            <DropdownMenuGroup key={group.organization.id}>
              <DropdownMenuLabel className="flex items-center gap-1.5 text-[10px] font-medium text-muted-foreground py-1">
                <Building2 className="h-3 w-3" />
                {group.organization.name}
              </DropdownMenuLabel>
              {group.users.map((user) => (
                <DemoUserMenuItem
                  key={user.id}
                  user={user}
                  isSelected={user.id === currentUser.id}
                  onSelect={setCurrentUser}
                />
              ))}
            </DropdownMenuGroup>
          ))}
        </div>

        <DropdownMenuSeparator />

        <div className="px-2 py-2 text-[10px] text-muted-foreground bg-muted/30 rounded-b-md">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" />
            <span>Select any user to explore the app from their perspective</span>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

interface DemoUserMenuItemProps {
  user: DemoUser
  isSelected: boolean
  onSelect: (user: DemoUser) => void
}

function DemoUserMenuItem({ user, isSelected, onSelect }: DemoUserMenuItemProps) {
  return (
    <DropdownMenuItem
      className={cn(
        "flex items-center gap-3 py-2 cursor-pointer",
        isSelected && "bg-accent"
      )}
      onClick={() => onSelect(user)}
    >
      <div
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold shrink-0",
          isSelected
            ? "bg-gradient-to-br from-primary/80 to-primary text-primary-foreground"
            : "bg-muted text-muted-foreground"
        )}
      >
        {user.initials}
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium truncate">{user.name}</span>
          {isSelected && <Check className="h-3.5 w-3.5 text-primary shrink-0" />}
        </div>
        <div className="flex items-center gap-1.5">
          <Badge
            variant="outline"
            className={cn("text-[9px] px-1 py-0 h-4", getRoleBadgeColor(user.role))}
          >
            {formatRoleName(user.role)}
          </Badge>
          <span className="text-[10px] text-muted-foreground truncate">{user.title}</span>
        </div>
      </div>
    </DropdownMenuItem>
  )
}

