"use client"

import Card from "../_components/ui/Card"
import Button from "../_components/ui/Button"

export default function AISummaryPage() {
  const summaries = [
    {
      id: 1,
      title: "Chemistry Lecture - Organic Syntheses",
      date: "Aug 24, 2026",
      keyPoints: [
        "Nucleophilic substitutions (SN1 vs SN2 mechanism kinetics and stereochemistry)",
        "Elimination reactions (E1 vs E2, Zaitsev's rule for major alkene products)",
        "Grignard reagents preparation and reactions with aldehydes/ketones to yield alcohols",
      ],
      actions: ["Review Zaitsev rule stereochemistry", "Practice SN2 mechanism questions"],
    },
    {
      id: 2,
      title: "Algorithms - Graph Search BFS & DFS",
      date: "Aug 22, 2026",
      keyPoints: [
        "Breadth-First Search (BFS) uses Queue FIFO, runtime O(V + E), finds shortest path in unweighted graphs",
        "Depth-First Search (DFS) uses Stack LIFO or Recursion, runtime O(V + E), topological sorting applications",
        "Space complexity: BFS O(V), DFS O(V) maximum depth recursion stack",
      ],
      actions: ["Implement DFS recursion algorithm", "Solve LeetCode #102 Binary Tree Level Order traversal"],
    },
  ]

  return (
    <div className="space-y-8 max-w-5xl">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-[#17203A]">AI Summary Hub</h1>
        <p className="text-sm text-[#64748B]">Let AI scan your raw lecture notes and extract key points, concepts, and study action items.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-[#17203A]">Latest Summaries</h2>
          {summaries.map((s) => (
            <Card key={s.id} className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-[#17203A] text-base">{s.title}</h3>
                  <p className="text-xs text-slate-400 mt-1">Generated on {s.date}</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-500 border border-blue-100/50">
                  AI Summary
                </span>
              </div>
              
              <div className="space-y-3 mb-5">
                <p className="text-xs font-bold text-[#17203A] uppercase tracking-wider">Key Takeaways</p>
                <ul className="list-disc list-inside space-y-2 text-xs text-[#64748B] leading-relaxed">
                  {s.keyPoints.map((pt, idx) => (
                    <li key={idx} className="marker:text-[#5B4BFF]">{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-100 pt-4 flex flex-wrap gap-2.5 items-center">
                <span className="text-xs font-bold text-[#17203A] uppercase tracking-wider mr-1">Action Items:</span>
                {s.actions.map((act, idx) => (
                  <span key={idx} className="inline-flex items-center rounded-full bg-slate-50 border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
                    {act}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Sidebar Summarize Tool */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-white border border-slate-100 hover:shadow-sm cursor-default p-6">
            <h2 className="text-lg font-bold text-[#17203A] mb-3">Quick Summarize</h2>
            <p className="text-xs text-[#64748B] leading-relaxed mb-4">
              Select one of your raw notes below to automatically extract bullet points and action items.
            </p>
            <div className="space-y-2.5">
              <div className="p-3 bg-slate-50/50 border border-slate-100 hover:border-indigo-100 rounded-xl cursor-pointer transition-all duration-200">
                <p className="text-xs font-semibold text-[#17203A] truncate">Physiology - Neural Synapses</p>
                <p className="text-[10px] text-slate-400 mt-1">Raw draft • 450 words</p>
              </div>
              <div className="p-3 bg-slate-50/50 border border-slate-100 hover:border-indigo-100 rounded-xl cursor-pointer transition-all duration-200">
                <p className="text-xs font-semibold text-[#17203A] truncate">Macroeconomics - Inflation Curves</p>
                <p className="text-[10px] text-slate-400 mt-1">Raw draft • 820 words</p>
              </div>
            </div>
            <div className="mt-4 pt-2">
              <Button className="w-full text-xs py-2.5">Summarize Note</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
