"use client"

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { time: "00:00", genuine: 4200, fake: 380, suspicious: 120 },
  { time: "04:00", genuine: 2800, fake: 250, suspicious: 90 },
  { time: "08:00", genuine: 5600, fake: 520, suspicious: 180 },
  { time: "12:00", genuine: 8200, fake: 780, suspicious: 240 },
  { time: "16:00", genuine: 7400, fake: 680, suspicious: 210 },
  { time: "20:00", genuine: 6100, fake: 580, suspicious: 170 },
  { time: "Now", genuine: 5800, fake: 490, suspicious: 150 },
]

export function DetectionTimelineChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -10, right: 10 }}>
          <defs>
            <linearGradient id="colorGenuine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorFake" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              color: "hsl(var(--foreground))",
            }}
          />
          <Area
            type="monotone"
            dataKey="genuine"
            stroke="hsl(var(--chart-2))"
            fillOpacity={1}
            fill="url(#colorGenuine)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="fake"
            stroke="hsl(var(--destructive))"
            fillOpacity={1}
            fill="url(#colorFake)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
