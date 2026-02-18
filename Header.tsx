
import React from 'react';

interface HeaderProps {
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          <div className="bg-indigo-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h.293m1.414 0l1.586 1.586m-4-1.414l1.414 1.414M11 11h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">Thrift<span className="text-indigo-600">Trip</span></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => onNavigate('home')} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Find Deals</button>
          <button onClick={() => onNavigate('privacy')} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Privacy</button>
          <button onClick={() => onNavigate('terms')} className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Terms</button>
        </nav>

        <button 
          onClick={() => document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-200"
        >
          Plan My Trip
        </button>
      </div>
    </header>
  );
};

export default Header;
