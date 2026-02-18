
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import ResultCard from './components/ResultCard';
import TripDetails from './components/TripDetails';
import Footer from './components/Footer';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Cookies from './pages/Cookies';
import { findThriftTrip } from './services/geminiService';
import { SearchParams, TripPlan } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(false);
  const [trips, setTrips] = useState<TripPlan[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<TripPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setTrips([]);
    
    // Auto scroll to results section
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    try {
      const results = await findThriftTrip(params);
      setTrips(results);
    } catch (err) {
      console.error(err);
      setError("We couldn't find deals for those parameters. Please try a different date range or origin.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'privacy': return <Privacy />;
      case 'terms': return <Terms />;
      case 'cookies': return <Cookies />;
      default: return (
        <>
          <Hero />
          <SearchForm onSearch={handleSearch} isLoading={isLoading} />
          
          <div ref={resultsRef} className="max-w-7xl mx-auto px-4 py-24 scroll-mt-20">
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-20 space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h.293m1.414 0l1.586 1.586m-4-1.414l1.414 1.414M11 11h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Finding Your Pairings</h3>
                  <p className="text-slate-500 animate-pulse">Comparing 1000s of flight paths and hotel rates...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-100 text-red-700 px-6 py-4 rounded-2xl flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
            )}

            {!isLoading && trips.length > 0 && (
              <div className="space-y-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="text-indigo-600 font-bold uppercase tracking-widest text-xs">Search Results</span>
                    <h2 className="text-4xl font-black text-slate-900">Found {trips.length} Thrift Trips</h2>
                  </div>
                  <p className="text-slate-500 text-sm max-w-sm">
                    We've matched the absolute cheapest flights with highly-rated hotels for your exact dates.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {trips.map((trip, idx) => (
                    <ResultCard 
                      key={idx} 
                      trip={trip} 
                      onSelect={(t) => setSelectedTrip(t)} 
                    />
                  ))}
                </div>
              </div>
            )}

            {!isLoading && trips.length === 0 && !error && (
              <div className="text-center py-20 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                <div className="bg-white w-16 h-16 rounded-2xl shadow-sm mx-auto flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No trips searched yet</h3>
                <p className="text-slate-500 max-w-xs mx-auto">Enter your travel parameters above to find the world's best budget pairings.</p>
              </div>
            )}
          </div>
        </>
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onNavigate={setCurrentPage} />
      
      <main className="flex-1">
        {renderContent()}
      </main>

      <Footer onNavigate={setCurrentPage} />

      {selectedTrip && (
        <TripDetails 
          trip={selectedTrip} 
          onClose={() => setSelectedTrip(null)} 
        />
      )}
    </div>
  );
};

export default App;
