import type React from "react"
import { Suspense } from "react"
import { ContractsInReview } from "@/components/dashboard/contracts-in-review"
import { HighRiskContracts } from "@/components/dashboard/high-risk-contracts"
import { UpcomingObligations } from "@/components/dashboard/upcoming-obligations"
import { RecentDecisions } from "@/components/dashboard/recent-decisions"
import { CycleTimeTrend } from "@/components/dashboard/cycle-time-trend"
import { FrictionClauses } from "@/components/dashboard/friction-clauses"
import { StartDemoCard } from "@/components/demo/start-demo-card"
import { Skeleton } from "@/components/ui/skeleton"
import { FileText, AlertTriangle, Brain, Scale } from "lucide-react"

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-48 w-full" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - Dark background */}
      <section className="bg-sidebar px-8 py-12 border-b border-sidebar-border">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-serif text-4xl font-medium text-sidebar-foreground tracking-tight mb-3">
            Your Legal Decisions, Institutionalized
          </h1>
          <p className="text-lg text-sidebar-foreground/70 max-w-2xl">
            Draft, negotiate, execute, and remember — in one system.
          </p>

          {/* Key Metrics - Large, weighty cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            <MetricCard icon={FileText} label="Active Contracts" value="47" subtext="12 added this week" />
            <MetricCard icon={Scale} label="In Review" value="8" subtext="3 need attention" />
            <MetricCard
              icon={AlertTriangle}
              label="High-Risk Exceptions"
              value="4"
              subtext="2 pending approval"
              highlight
            />
            <MetricCard icon={Brain} label="Decisions Captured" value="156" subtext="This quarter" />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="px-8 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <StartDemoCard />

          <Suspense fallback={<DashboardSkeleton />}>
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Main content - 2 columns */}
              <div className="space-y-8 lg:col-span-2">
                <ContractsInReview />
                <HighRiskContracts />
              </div>

              {/* Sidebar - 1 column */}
              <div className="space-y-8">
                <CycleTimeTrend />
                <FrictionClauses />
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              <UpcomingObligations />
              <RecentDecisions />
            </div>
          </Suspense>
        </div>
      </div>
    </div>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  subtext,
  highlight,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  subtext: string
  highlight?: boolean
}) {
  return (
    <div
      className={`
      rounded-lg p-6 
      ${highlight ? "bg-primary/10 border border-primary/20" : "bg-sidebar-accent/50 border border-sidebar-border"}
    `}
    >
      <div className="flex items-center gap-3 mb-4">
        <Icon className={`h-5 w-5 ${highlight ? "text-primary" : "text-sidebar-foreground/60"}`} />
        <span className="text-sm text-sidebar-foreground/70 font-medium">{label}</span>
      </div>
      <p className={`text-3xl font-serif font-medium ${highlight ? "text-primary" : "text-sidebar-foreground"}`}>
        {value}
      </p>
      <p className="text-xs text-sidebar-foreground/50 mt-1">{subtext}</p>
    </div>
  )
}
