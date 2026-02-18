
import React, { useState, useEffect } from 'react';
import { SearchParams } from '../types';
import { POPULAR_CITIES } from '../constants';
import { detectLocation } from '../services/locationService';

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const [origin, setOrigin] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [stayDays, setStayDays] = useState(5);
  const [passengers, setPassengers] = useState(1);

  useEffect(() => {
    // 1. Set default dates
    const today = new Date();
    const minDateStr = today.toISOString().split('T')[0];
    setStartDate(minDateStr);
    
    // Default return window end to 1 month from departure start
    const defaultEnd = new Date();
    defaultEnd.setMonth(today.getMonth() + 1);
    
    // Safety check for short months/leap years to ensure at least 30 days
    if (defaultEnd.getTime() <= today.getTime() + (28 * 24 * 60 * 60 * 1000)) {
       defaultEnd.setDate(today.getDate() + 31);
    }
    setEndDate(defaultEnd.toISOString().split('T')[0]);

    // 2. Auto-detect origin
    const initLocation = async () => {
      try {
        console.log("[SearchForm] Triggering auto-location detection...");
        const loc = await detectLocation();
        if (loc && loc.city && loc.country) {
          // Ensure we don't overwrite if user already started typing
          setOrigin(prev => prev ? prev : `${loc.city}, ${loc.country}`);
        }
      } catch (error) {
        console.error("[SearchForm] Location detection error:", error);
        setOrigin(prev => prev ? prev : 'London, UK');
      }
    };
    initLocation();
  }, []);

  const handleOriginChange = (val: string) => {
    setOrigin(val);
    const trimmedVal = val.trim();
    if (trimmedVal.length > 0) {
      const searchTerms = trimmedVal.toLowerCase().split(/[ ,]+/);
      const filtered = POPULAR_CITIES.filter(city => {
        const cityLower = city.toLowerCase();
        return searchTerms.every(term => cityLower.includes(term));
      }).slice(0, 12);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ origin, startDate, endDate, stayDays, passengers });
  };

  const today = new Date();
  const minDate = today.toISOString().split('T')[0];
  const maxDateLimit = new Date();
  maxDateLimit.setMonth(today.getMonth() + 3);
  const maxDateStr = maxDateLimit.toISOString().split('T')[0];

  return (
    <section id="search-section" className="max-w-6xl mx-auto px-4 -mt-12 relative z-20">
      <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 sm:p-12 border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Row 1: Origin and Window */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Flying From (Origin)</label>
              <div className="relative">
                <input
                  type="text"
                  value={origin}
                  onChange={(e) => handleOriginChange(e.target.value)}
                  onFocus={() => { if (origin) handleOriginChange(origin); }}
                  placeholder="Where are you flying from?"
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-5 text-slate-900 font-bold focus:bg-white focus:border-indigo-600 focus:ring-4 focus:ring-indigo-500/10 transition-all outline-none"
                  required
                />
                {suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white shadow-2xl rounded-2xl mt-3 border border-slate-100 z-50 overflow-hidden">
                    <div className="max-h-96 overflow-y-auto overscroll-contain">
                      {suggestions.map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => { setOrigin(city); setSuggestions([]); }}
                          className="w-full text-left px-6 py-4 hover:bg-indigo-50 text-sm font-bold border-b border-slate-50 last:border-none transition-colors flex items-center gap-3"
                        >
                          <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Earliest Departure</label>
                <input
                  type="date"
                  min={minDate}
                  max={maxDateStr}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-5 text-slate-900 font-bold focus:bg-white focus:border-indigo-600 transition-all outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Latest Return</label>
                <input
                  type="date"
                  min={startDate || minDate}
                  max={maxDateStr}
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-6 py-5 text-slate-900 font-bold focus:bg-white focus:border-indigo-600 transition-all outline-none"
                  required
                />
              </div>
            </div>
          </div>

          {/* Row 2: Stay and Passengers */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">
                Desired Stay Duration: <span className="text-indigo-600 font-black">{stayDays} days</span>
              </label>
              <div className="flex items-center gap-6 bg-slate-50 rounded-2xl px-8 py-5">
                <input
                  type="range"
                  min="2"
                  max="21"
                  value={stayDays}
                  onChange={(e) => setStayDays(parseInt(e.target.value))}
                  className="flex-1 accent-indigo-600 h-2 rounded-lg cursor-pointer"
                />
                <span className="text-sm font-black text-slate-900 w-10 text-right">{stayDays}d</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Total Travelers</label>
                <div className="flex items-center justify-between bg-slate-50 rounded-2xl px-6 py-4 border-2 border-transparent">
                  <button
                    type="button"
                    onClick={() => setPassengers(Math.max(1, passengers - 1))}
                    className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center hover:bg-slate-100 font-black transition-colors"
                  >
                    -
                  </button>
                  <span className="font-black text-slate-900 text-lg">{passengers}</span>
                  <button
                    type="button"
                    onClick={() => setPassengers(Math.min(10, passengers + 1))}
                    className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center hover:bg-slate-100 font-black transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className={`h-[72px] bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-4 ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-1'}`}
              >
                {isLoading ? (
                  <div className="flex items-center gap-3">
                    <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Searching...</span>
                  </div>
                ) : (
                  "Find Pairing"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SearchForm;
