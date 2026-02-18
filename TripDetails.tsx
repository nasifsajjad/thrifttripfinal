
import React from 'react';
import { TripPlan } from '../types';

interface TripDetailsProps {
  trip: TripPlan;
  onClose: () => void;
}

const TripDetails: React.FC<TripDetailsProps> = ({ trip, onClose }) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="bg-white w-full max-w-5xl h-full sm:h-auto sm:max-h-[92vh] sm:rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col animate-slide-up">
        {/* Header Section */}
        <div className="relative h-64 sm:h-80 flex-shrink-0">
          <img 
            src={`https://images.unsplash.com/photo-1517404215738-15263e9f9178?auto=format&fit=crop&w=1200&q=80&sig=${trip.destination}`} 
            alt={trip.destination}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-slate-900/20 to-transparent"></div>
          
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 bg-white/30 hover:bg-white/50 backdrop-blur-xl text-white p-3 rounded-full transition-all border border-white/20 z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="absolute bottom-0 left-0 p-8 sm:p-12 w-full">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-md shadow-lg shadow-indigo-600/20">
                    Cheapest Pair Found
                  </span>
                </div>
                <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tighter leading-none mb-2">{trip.destination}</h2>
                <p className="text-slate-600 text-lg font-medium">{trip.country} • {trip.summary}</p>
              </div>
              <div className="hidden sm:block text-right">
                <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">Total Estimated Cost</p>
                <p className="text-4xl font-black text-indigo-600">{trip.currency}{trip.totalCost}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-12 space-y-12 bg-slate-50/50">
          
          {/* Booking Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </span>
                <span className="text-2xl font-black text-slate-900">{trip.currency}{trip.flightPrice}</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-1">Round-trip Flight</h4>
              <p className="text-slate-500 text-sm mb-6">Cheapest flight found on these exact dates for {trip.currency}{trip.flightPrice} total.</p>
              <a 
                href={trip.flightBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full text-center bg-indigo-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20"
              >
                Book Flight
              </a>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </span>
                <span className="text-2xl font-black text-slate-900">{trip.currency}{trip.hotelPrice}</span>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-1">Stay: {trip.hotelName}</h4>
              <p className="text-slate-500 text-sm mb-6 truncate">Best rated budget accommodation for your stay duration.</p>
              <a 
                href={trip.hotelBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto w-full text-center bg-emerald-600 text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20"
              >
                Book Hotel
              </a>
            </div>

            <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-sm flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="w-12 h-12 bg-white/10 text-white rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <span className="text-2xl font-black">{trip.currency}{trip.foodCost + trip.sightseeingCost}</span>
              </div>
              <h4 className="text-lg font-bold mb-1">On-Ground Budget</h4>
              <p className="text-slate-400 text-sm mb-6">Estimated food ({trip.currency}{trip.foodCost}) and activities ({trip.currency}{trip.sightseeingCost}).</p>
              <div className="mt-auto space-y-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                  <span>Grand Total</span>
                  <span className="text-indigo-400">{trip.currency}{trip.totalCost}</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[70%]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Itinerary */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">Your Travel Plan</h3>
              <div className="flex items-center gap-4 text-sm text-slate-500 font-bold">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                  {formatDate(trip.departureDate)}
                </span>
                <span>→</span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  {formatDate(trip.returnDate)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trip.itinerary.map((day) => (
                <div key={day.day} className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:border-indigo-100 transition-colors group">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center text-xs font-black">
                      {day.day}
                    </span>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Activity Agenda</span>
                  </div>
                  <ul className="space-y-4">
                    {day.activities.map((activity, i) => (
                      <li key={i} className="flex gap-4 text-slate-600 text-sm leading-relaxed">
                        <span className="text-indigo-500 font-black text-lg">•</span>
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Mobile Footer (sticky) */}
        <div className="sm:hidden p-6 bg-white border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="block text-[10px] font-black text-slate-400 uppercase">Trip Total</span>
            <span className="text-2xl font-black text-indigo-600">{trip.currency}{trip.totalCost}</span>
          </div>
          <button 
            onClick={onClose}
            className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default TripDetails;
