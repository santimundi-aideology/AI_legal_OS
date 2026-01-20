import Link from "next/link"
import { Plus, PlayCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, Sarah. Here&apos;s what needs your attention.</p>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" asChild>
          <Link href="/contracts/new">
            <Plus className="mr-2 h-4 w-4" />
            Upload Contract
          </Link>
        </Button>
        <Button asChild>
          <Link href="/contracts?action=review">
            <PlayCircle className="mr-2 h-4 w-4" />
            Start Review
          </Link>
        </Button>
      </div>
    </div>
  )
}
