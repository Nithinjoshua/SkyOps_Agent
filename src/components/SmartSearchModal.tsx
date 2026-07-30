import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, Plane, User, MapPin, Coffee, Shield, HeartPulse, BatteryCharging, Luggage, Navigation } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SmartSearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, flights, passengers, pois, setActiveNavTab } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();

  const filteredFlights = q ? flights.filter(f => 
    f.flightNumber.toLowerCase().includes(q) ||
    f.airline.toLowerCase().includes(q) ||
    f.destination.toLowerCase().includes(q) ||
    f.gate.toLowerCase().includes(q)
  ) : flights.slice(0, 3);

  const filteredPassengers = q ? passengers.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.passportNumber.toLowerCase().includes(q) ||
    p.boardingPassId.toLowerCase().includes(q)
  ) : passengers;

  const filteredPOIs = q ? pois.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q)
  ) : pois;

  const handleSelectFlight = (flightNum: string) => {
    setIsSearchOpen(false);
    setActiveNavTab('flights');
  };

  const handleSelectPOI = (poiName: string) => {
    setIsSearchOpen(false);
    setActiveNavTab('map');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl glass-panel rounded-2xl border border-cyan-500/30 overflow-hidden shadow-2xl shadow-cyan-500/20"
        >
          {/* Header Search Input */}
          <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-slate-900/90 gap-3">
            <Search className="w-5 h-5 text-cyan-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Flight #, Passenger, Destination, Gate, Lounge, Medical, Cafe..."
              className="w-full bg-transparent text-white placeholder-gray-400 text-sm focus:outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} className="p-1 text-gray-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            )}
            <button onClick={() => setIsSearchOpen(false)} className="px-2 py-1 text-xs text-gray-400 bg-white/5 rounded-md hover:bg-white/10">
              ESC
            </button>
          </div>

          {/* Search Body Content */}
          <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">

            {/* Quick Suggestions / Flights */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
                <Plane className="w-3.5 h-3.5" /> Flights & Gates
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredFlights.map(flight => (
                  <div
                    key={flight.id}
                    onClick={() => handleSelectFlight(flight.flightNumber)}
                    className="p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-white/5 hover:border-cyan-500/30 cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-white">{flight.flightNumber}</span>
                        <span className={`px-1.5 py-0.5 text-[10px] font-semibold rounded ${
                          flight.status === 'Delayed' ? 'bg-amber-500/20 text-amber-300' :
                          flight.status === 'On Time' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-blue-500/20 text-blue-300'
                        }`}>
                          {flight.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{flight.originCode} → {flight.destinationCode} ({flight.destination})</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono text-cyan-400 font-semibold">Gate {flight.gate}</span>
                      <p className="text-[10px] text-gray-400">{flight.scheduledDeparture}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Passengers */}
            {filteredPassengers.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-purple-400 uppercase tracking-wider mb-2">
                  <User className="w-3.5 h-3.5" /> Passengers
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredPassengers.map(p => (
                    <div key={p.id} className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-white">{p.name}</p>
                        <p className="text-[10px] text-gray-400">Flight: {p.flightNumber} | Seat {p.seat} ({p.class})</p>
                      </div>
                      <span className="text-[10px] font-mono bg-purple-500/10 text-purple-300 px-2 py-0.5 rounded border border-purple-500/20">
                        {p.boardingPassId}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Airport POIs & Services */}
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-2">
                <MapPin className="w-3.5 h-3.5" /> Airport Facilities & Indoor Services
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredPOIs.map(poi => (
                  <div
                    key={poi.id}
                    onClick={() => handleSelectPOI(poi.name)}
                    className="p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-white/5 hover:border-emerald-500/30 cursor-pointer transition-all flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mt-0.5">
                      {poi.category === 'coffee' || poi.category === 'restaurant' ? <Coffee className="w-4 h-4" /> :
                       poi.category === 'security' ? <Shield className="w-4 h-4" /> :
                       poi.category === 'medical' ? <HeartPulse className="w-4 h-4" /> :
                       poi.category === 'charging' ? <BatteryCharging className="w-4 h-4" /> :
                       poi.category === 'baggage' ? <Luggage className="w-4 h-4" /> :
                       <Navigation className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-white">{poi.name}</p>
                      <p className="text-[10px] text-gray-400 line-clamp-1">{poi.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-emerald-400 font-mono">{poi.walkMinutes} min walk</span>
                        <span className="text-[10px] text-gray-500">Terminal {poi.terminal}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="p-3 bg-slate-950/80 border-t border-white/10 text-center text-[11px] text-gray-400 font-mono">
            Powered by SkyOps Autonomous AI Search Engine
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
