
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-16 pb-24 lg:pt-32 lg:pb-40">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
            Global Travel on Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Terms & Budget</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">
            Stop searching for destinations. Tell us when you want to go and how long for. 
            Our AI pairs the cheapest flights with high-value hotels, giving you a total transparent price.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full border border-indigo-100 font-medium">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
              Cheapest Flights Found
            </div>
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full border border-emerald-100 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              Hotel Matches Confirmed
            </div>
            <div className="flex items-center gap-2 bg-violet-50 text-violet-700 px-4 py-2 rounded-full border border-violet-100 font-medium">
              <span className="w-2 h-2 rounded-full bg-violet-600 animate-pulse"></span>
              Full Itinerary Included
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative background blur */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
    </div>
  );
};

export default Hero;
