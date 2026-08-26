"use client"

import Card from "../_components/ui/Card"

export default function AnalyticsPage() {
  const weeklyData = [
    { day: "Mon", hours: 4.5, pct: "60%" },
    { day: "Tue", hours: 6.2, pct: "85%" },
    { day: "Wed", hours: 3.8, pct: "50%" },
    { day: "Thu", hours: 7.5, pct: "100%" },
    { day: "Fri", hours: 5.0, pct: "68%" },
    { day: "Sat", hours: 2.5, pct: "35%" },
    { day: "Sun", hours: 1.2, pct: "16%" },
  ]

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-[#17203A]">Analytics & Insights</h1>
        <p className="text-sm text-[#64748B]">Visualize your study progress, task completion metrics, and focus streaks.</p>
      </div>

      {/* Mini Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-5">
          <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Total Focus Time</p>
          <p className="text-3xl font-extrabold text-[#5B4BFF] mt-2">30.7 hrs</p>
          <p className="text-xs text-[#10B981] font-semibold mt-1.5">↑ 12.4% vs last week</p>
        </Card>
        <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-5">
          <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Task Completion Rate</p>
          <p className="text-3xl font-extrabold text-[#10B981] mt-2">92.4%</p>
          <p className="text-xs text-[#10B981] font-semibold mt-1.5">↑ 3.8% improvement</p>
        </Card>
        <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-5">
          <p className="text-xs font-bold text-[#64748B] uppercase tracking-wider">Active Study Streak</p>
          <p className="text-3xl font-extrabold text-[#F97316] mt-2">5 Days</p>
          <p className="text-xs text-[#64748B] font-medium mt-1.5">Target: 7 Days weekly</p>
        </Card>
      </div>

      {/* Main Bar Chart */}
      <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-6">
        <h2 className="text-lg font-bold text-[#17203A] mb-6">Weekly Focus Analysis (Hours)</h2>
        <div className="h-64 flex items-end gap-3 sm:gap-6 border-b border-slate-100 pb-4">
          {weeklyData.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
              <span className="text-[10px] font-bold text-[#64748B] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {d.hours}h
              </span>
              <div 
                className="w-full bg-gradient-to-t from-[#5B4BFF] to-[#8B5CF6] rounded-t-lg transition-all duration-500 shadow-md shadow-[#5B4BFF]/10 group-hover:scale-x-105"
                style={{ height: d.pct }}
              />
              <span className="text-xs font-medium text-[#64748B] mt-1">{d.day}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Space Allocation & Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-6">
          <h2 className="text-lg font-bold text-[#17203A] mb-4">Space Breakdown</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#17203A] mb-1.5">
                <span>Academic Space</span>
                <span>55%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#5B4BFF] h-full rounded-full" style={{ width: "55%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#17203A] mb-1.5">
                <span>Projects Space</span>
                <span>30%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#8B5CF6] h-full rounded-full" style={{ width: "30%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#17203A] mb-1.5">
                <span>Personal Space</span>
                <span>15%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-[#F97316] h-full rounded-full" style={{ width: "15%" }} />
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-6">
          <h2 className="text-lg font-bold text-[#17203A] mb-4">Note Productivity Metrics</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 text-sm">📝</div>
              <div>
                <p className="text-sm font-semibold text-[#17203A]">12 Notes Created</p>
                <p className="text-xs text-[#64748B]">Across all active spaces this cycle</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[#5B4BFF] text-sm">⚡</div>
              <div>
                <p className="text-sm font-semibold text-[#17203A]">4 Smart AI Summaries</p>
                <p className="text-xs text-[#64748B]">Generated to condense key details</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-[#10B981] text-sm">✅</div>
              <div>
                <p className="text-sm font-semibold text-[#17203A]">22 Tasks Completed</p>
                <p className="text-xs text-[#64748B]">Out of 24 scheduled checklist items</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
