export default function AnalyticsHeroCard() {
  return (
    <div className="relative w-[540px] h-[420px]">
      {/* Background Chart Card */}
      <div className="absolute right-0 top-12 w-[420px] h-[300px] bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-6 overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-gray-400 font-medium">Analytics Trend</p>
            <h3 className="text-xl font-semibold text-gray-900">Revenue Overview</h3>
          </div>

          <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
            <button className="px-3 py-1 text-xs text-gray-500 rounded-lg">
              Weekly
            </button>
            <button className="px-3 py-1 text-xs bg-blue-600 text-white rounded-lg shadow-sm">
              Monthly
            </button>
          </div>
        </div>

        {/* Grid Background */}
        <div className="absolute inset-x-6 top-24 bottom-10">
          <div className="relative w-full h-full">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute left-0 w-full border-t border-dashed border-gray-200"
                style={{ top: `${i * 22}%` }}
              />
            ))}

            {/* Trend Lines */}
            <svg
              viewBox="0 0 400 180"
              className="absolute inset-0 w-full h-full"
              fill="none"
            >
              {/* Blue Line */}
              <path
                d="M0 120 C60 90, 100 140, 160 100 C220 60, 280 120, 400 40"
                stroke="#2563eb"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />

              {/* Green Line */}
              <path
                d="M0 150 C70 130, 120 160, 180 135 C250 105, 320 150, 400 100"
                stroke="#22c55e"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
                opacity="0.7"
              />
            </svg>

            {/* Labels */}
            <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-400 px-2">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Card */}
      <div className="absolute top-2 left-16 bg-white rounded-2xl shadow-lg px-5 py-4 w-[140px] z-20 border border-gray-100">
        <p className="text-sm text-gray-500 mb-2">Revenue</p>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blue-600" />
          <div>
            <h4 className="text-lg font-semibold text-gray-900">$45.6K</h4>
            <p className="text-xs text-gray-400">+12.5%</p>
          </div>
        </div>
      </div>

      {/* Expense Card */}
      <div className="absolute top-2 left-[240px] bg-white rounded-2xl shadow-lg px-5 py-4 w-[140px] z-20 border border-gray-100">
        <p className="text-sm text-gray-500 mb-2">Expense</p>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-600" />
          <div>
            <h4 className="text-lg font-semibold text-gray-900">$18.2K</h4>
            <p className="text-xs text-gray-400">-4.3%</p>
          </div>
        </div>
      </div>

      {/* Profit Floating Card */}
      <div className="absolute left-0 top-[120px] bg-blue-600 rounded-3xl w-[140px] h-[140px] z-30 shadow-[0_15px_40px_rgba(37,99,235,0.35)] p-5 flex flex-col justify-between">
        <div>
          <p className="text-blue-100 text-sm">Profit</p>
          <h3 className="text-3xl text-white font-bold mt-2">$8.4K</h3>
        </div>

        <div>
          <div className="h-[2px] w-20 bg-blue-300 rounded-full mb-2" />
          <div className="h-[2px] w-14 bg-blue-200 rounded-full" />
        </div>
      </div>

      {/* Cash Balance Card */}
      <div className="absolute right-0 top-0 bg-green-600 rounded-[28px] w-[180px] h-[130px] z-30 shadow-[0_15px_40px_rgba(34,197,94,0.35)] overflow-hidden p-5">
        <div className="relative z-10">
          <p className="text-green-100 text-sm">Cash Balance</p>
          <h3 className="text-white text-2xl font-bold leading-tight mt-2">
            $132K
          </h3>
          <p className="text-green-100 text-xs mt-2">Available Funds</p>
        </div>

        <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-400/40 rounded-full blur-md" />
        <div className="absolute right-4 top-4 w-10 h-10 bg-white/15 rounded-xl backdrop-blur-sm" />
      </div>
    </div>
  )
}
