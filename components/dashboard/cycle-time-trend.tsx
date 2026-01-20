"use client"

import { TrendingDown } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, XAxis, YAxis } from "recharts"

const data = [
  { week: "W1", days: 12 },
  { week: "W2", days: 10 },
  { week: "W3", days: 11 },
  { week: "W4", days: 8 },
  { week: "W5", days: 7 },
  { week: "W6", days: 6 },
]

const chartConfig = {
  days: {
    label: "Days",
    color: "hsl(var(--chart-1))",
  },
}

export function CycleTimeTrend() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Cycle Time Trend</CardTitle>
            <CardDescription>Average days to close contracts</CardDescription>
          </div>
          <div className="flex items-center gap-1 text-sm text-green-600">
            <TrendingDown className="h-4 w-4" />
            <span>-50%</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[180px] w-full">
          <LineChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
            <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} width={30} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="days"
              stroke="var(--color-days)"
              strokeWidth={2}
              dot={{ fill: "var(--color-days)", strokeWidth: 0 }}
            />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
