// src/components/marketing/Features.tsx

export default function Features() {
  return (
    <section className="bg-[#F8FAFC] py-20" id="features">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-slate-900 mb-4">
            Everything you need to ace your exams.
          </h2>
          <p className="text-xl text-slate-600">
            Smart tools built for students, by students.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          
          {/* AI Auto-Scheduler */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              AI Auto-Scheduler
            </h3>

            <div className="space-y-3">
              <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-slate-500 mb-4">
                <div>Mon</div>
                <div>Tue</div>
                <div>Wed</div>
                <div>Thu</div>
                <div>Fri</div>
                <div>Sat</div>
                <div>Sun</div>
              </div>

              <div className="space-y-2">
                <div className="bg-blue-100 border-l-4 border-blue-500 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-blue-900">
                    Data Structure – Arrays
                  </p>
                  <p className="text-xs text-blue-700">
                    9:00 AM – 11:00 AM
                  </p>
                </div>

                <div className="bg-purple-100 border-l-4 border-purple-500 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-purple-900">
                    Physics – Mechanics
                  </p>
                  <p className="text-xs text-purple-700">
                    2:00 PM – 4:00 PM
                  </p>
                </div>

                <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-green-900">
                    Chemistry – Organic
                  </p>
                  <p className="text-xs text-green-700">
                    6:00 PM – 7:30 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Focus Mode */}
          <div className="lg:row-span-2 bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow flex flex-col">
            <h3 className="text-2xl font-bold text-slate-900 mb-8">
              Deep Focus Mode
            </h3>

            <div className="flex-1 flex items-center justify-center">
              <div className="relative">
                <svg className="w-48 h-48 transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#e2e8f0"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray="552.92"
                    strokeDashoffset="138.23"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#9333ea" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-bold text-slate-900">
                    25:00
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-8 p-4 bg-slate-50 rounded-xl">
              <span className="text-sm font-semibold text-slate-700">
                Block Distractions
              </span>
              <div className="relative w-14 h-7 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full shadow-inner">
                <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow" />
              </div>
            </div>
          </div>

          {/* Performance Analytics */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Performance Analytics
            </h3>

            <div className="relative h-48">
              <svg
                className="w-full h-full"
                viewBox="0 0 400 150"
                preserveAspectRatio="none"
              >
                <path
                  d="M 0 120 L 0 100 L 50 85 L 100 90 L 150 70 L 200 65 L 250 50 L 300 45 L 350 30 L 400 25 L 400 120 Z"
                  fill="url(#chartGradient)"
                />
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#9333ea" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-900">
                  24.5h
                </p>
                <p className="text-sm text-slate-600">
                  This Week
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  +18%
                </p>
                <p className="text-sm text-slate-600">
                  vs Last Week
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">
                  94%
                </p>
                <p className="text-sm text-slate-600">
                  Goal Progress
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}