import React from 'react';
import { useApp } from '../context/AppContext';
import { Plane, Navigation, Cpu, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { activeTab, setActiveTab, activeIncident } = useApp();

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 px-4 lg:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('console')}>
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
            <Navigation className="w-5 h-5 text-white transform -rotate-45 stroke-[2.5]" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-wider text-white bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-300">
                SKYOPS<span className="text-cyan-400 font-light">AI</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] uppercase font-mono tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full flex items-center gap-1">
                <Cpu className="w-2.5 h-2.5" /> MISSION CONTROL
              </span>
            </div>
            <p className="text-[10px] text-gray-400 font-mono tracking-tight hidden sm:block">Autonomous Passenger Navigation Orchestrator</p>
          </div>
        </div>

        {/* Center: Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-white/5">
          {[
            { id: 'home', label: 'Home' },
            { id: 'console', label: 'Incident Console' },
            { id: 'navigation', label: 'Live Passenger Navigation' },
            { id: 'agents', label: 'Mission Control' },
            { id: 'map', label: 'Indoor Floor Plan' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20 font-bold'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Right Status Badge */}
        <div className="hidden sm:flex items-center gap-2">
          {activeIncident && activeIncident.status === 'Active' ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold animate-pulse">
              <ShieldAlert className="w-4 h-4 text-amber-400" /> MISSION ACTIVE: {activeIncident.incidentType}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Navigation Ready
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
