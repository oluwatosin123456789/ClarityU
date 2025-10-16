import React from 'react';

const FinancialSteps: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Green gradient glow in bottom-left */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600/30 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
        {/* Heading */}
        <h1 className="text-4xl md:text-4xl lg:text-6xl font-bold mb-12 max-w-4xl leading-tight">
          The 4 steps route to better financial management. Smarter accounting for faster growth.
        </h1>
        
        {/* Decorative squiggle and star */}
        <div className="mb-12 flex items-end gap-4">
          <svg width="24" height="24" viewBox="0 0 24 24" className="text-white">
            <path
              d="M12 2L14.09 8.26L20 10L14.09 11.74L12 18L9.91 11.74L4 10L9.91 8.26L12 2Z"
              fill="currentColor"
            />
          </svg>
          <svg width="120" height="150" viewBox="0 0 120 150" className="text-white" fill="none" stroke="currentColor" strokeWidth="2">
            <path
              d="M 10 10 Q 30 40, 25 70 Q 20 100, 45 120 Q 70 140, 60 150"
              strokeLinecap="round"
            />
          </svg>
        </div>
        
        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2.5fr_1fr_1fr] gap-0 rounded-2xl overflow-hidden">
          {/* Step 01 */}
          <div className="bg-neutral-900 flex items-center justify-center p-8 min-h-[300px]">
            <div className="transform -rotate-90 whitespace-nowrap">
              <span className="text-gray-400 text-lg font-medium">01. Analyze</span>
            </div>
          </div>
          
          {/* Step 02 - Wide card */}
          <div className="bg-neutral-900 p-8 md:p-12 flex flex-col justify-center">
            <div className="text-7xl md:text-8xl font-bold mb-4">02.</div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Tracking Expenses</h3>
            <p className="text-gray-400 text-lg">
              Gather information about your business, its structure, goals and policies.
            </p>
          </div>
          
          {/* Step 03 */}
          <div className="bg-neutral-900 flex items-center justify-center p-8 min-h-[300px]">
            <div className="transform -rotate-90 whitespace-nowrap">
              <span className="text-gray-400 text-lg font-medium">03. Send & get payments</span>
            </div>
          </div>
          
          {/* Step 04 */}
          <div className="bg-neutral-900 flex items-center justify-center p-8 min-h-[300px]">
            <div className="transform -rotate-90 whitespace-nowrap">
              <span className="text-gray-400 text-lg font-medium">04. Analyse Cashflow</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialSteps;