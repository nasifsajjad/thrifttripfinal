
import React from 'react';
import { TripPlan } from '../types';

interface ResultCardProps {
  trip: TripPlan;
  onSelect: (trip: TripPlan) => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ trip, onSelect }) => {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div 
      className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden hover:shadow-2xl hover:scale-[1.01] transition-all duration-300 cursor-pointer group flex flex-col h-full"
      onClick={() => onSelect(trip)}
    >
      <div className="relative h-56 overflow-hidden">
        <img 
          src={`https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80&sig=${trip.destination}`} 
          alt={trip.destination}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
        
        <div className="absolute top-4 left-4 flex gap-2">
          <div className="bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">
            Best Value
          </div>
        </div>

        <div className="absolute bottom-6 left-6 right-6 text-white">
          <h3 className="text-3xl font-black leading-tight tracking-tight">{trip.destination}</h3>
          <p className="text-sm font-medium opacity-80 flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {trip.country}
          </p>
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Cheapest Dates</span>
              <span className="text-sm font-extrabold text-slate-800">
                {formatDate(trip.departureDate)} — {formatDate(trip.returnDate)}
              </span>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Fare</span>
              <span className="text-sm font-extrabold text-indigo-600">{trip.currency}{trip.flightPrice + trip.hotelPrice}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-slate-600 text-sm">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <span className="font-medium truncate">{trip.hotelName}</span>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
          <div>
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Est. Trip Cost</span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-slate-900">{trip.currency}{trip.totalCost}</span>
              <span className="text-xs font-bold text-slate-400">/total</span>
            </div>
          </div>
          <div className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-sm group-hover:bg-indigo-600 transition-colors shadow-xl shadow-slate-200 group-hover:shadow-indigo-200">
            View Plan
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
