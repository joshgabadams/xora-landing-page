// ClosingCTA.jsx
export default function ClosingCTA() {
  return (
    <div className="relative -mt-12 mb-12 z-10">
      <div className="max-w-[800px] mx-auto px-6">
        <div className="bg-blue-700 rounded-3xl p-10 md:p-12 shadow-2xl overflow-hidden relative">
          
          {/* Subtle background decoration (optional but nice) */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-600/30 rounded-full blur-3xl"></div>
          <div className="absolute -left-12 bottom-0 w-56 h-56 bg-blue-500/20 rounded-full blur-3xl"></div>

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 relative z-10">
            
            {/* Left Text Content */}
            <div className="flex-1">
              <h2 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-3">
                Ready to run a smarter, faster business?
              </h2>
              <p className="text-blue-100 text-base md:text-lg leading-relaxed">
                Join hundreds of Nigerian and African companies already simplifying their finances with XORA.
              </p>
            </div>

            {/* CTA Button */}
            <div className="flex-shrink-0 w-full lg:w-auto">
              <button 
                className="group w-full lg:w-auto h-14 px-8 bg-amber-500 hover:bg-amber-400 
                           transition-all duration-300 rounded-2xl flex items-center justify-center gap-3 
                           shadow-lg shadow-amber-500/30 hover:shadow-xl hover:-translate-y-0.5 outline outline-1 outline-black/10"
              >
                <span className="text-black font-semibold text-base">
                  Start your free trial today
                </span>
                
                {/* Arrow Icon */}
                <div className="w-8 h-8 flex items-center justify-center bg-black rounded-xl transition-transform group-hover:translate-x-1">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="w-5 h-5 text-white" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}