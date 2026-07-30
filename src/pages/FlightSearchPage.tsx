import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plane, Search, Filter, Clock, MapPin, AlertTriangle, ChevronRight, Luggage } from 'lucide-react';

export const FlightSearchPage: React.FC = () => {
  const { flights, setActiveNavTab } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = flights.filter(f => {
    const matchesSearch = f.flightNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.airline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.gate.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || f.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 py-4">
      {/* Header & Filter Bar */}
      <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Plane className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-extrabold text-white">Flight Radar & Search Directory</h2>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">Live monitoring across Terminal 1, 2, and 3</p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-cyan-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Flight #, Airline, Gate..."
                className="w-full bg-slate-900 text-white placeholder-gray-400 pl-9 pr-3 py-2 rounded-xl border border-white/10 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-white/10">
          <span className="text-xs font-mono text-gray-400 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter Status:
          </span>
          {['all', 'on time', 'delayed', 'boarding', 'cancelled', 'emergency'].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-full text-xs font-mono capitalize transition-all ${
                statusFilter === st
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-gray-400 hover:text-white bg-white/5'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Flight Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(flight => (
          <div
            key={flight.id}
            className="glass-panel glass-panel-hover rounded-3xl p-5 border border-white/10 space-y-4 cursor-pointer"
            onClick={() => setActiveNavTab('dashboard')}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-mono uppercase block">{flight.airline}</span>
                <span className="text-xl font-extrabold text-white font-mono">{flight.flightNumber}</span>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold border ${
                flight.status === 'Delayed' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                flight.status === 'On Time' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                flight.status === 'Cancelled' ? 'bg-red-500/20 text-red-300 border-red-500/40' :
                'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
              }`}>
                {flight.status}
              </span>
            </div>

            <div className="flex items-center justify-between text-center pt-2 border-t border-white/5">
              <div className="text-left">
                <span className="text-xl font-bold text-white font-mono">{flight.originCode}</span>
                <p className="text-[11px] text-gray-400">{flight.origin}</p>
                <span className="text-[10px] text-gray-500 font-mono">{flight.scheduledDeparture}</span>
              </div>
              <Plane className="w-5 h-5 text-cyan-400 transform rotate-90" />
              <div className="text-right">
                <span className="text-xl font-bold text-white font-mono">{flight.destinationCode}</span>
                <p className="text-[11px] text-gray-400">{flight.destination}</p>
                <span className="text-[10px] text-gray-500 font-mono">{flight.scheduledArrival}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs font-mono">
              <div className="p-2 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[9px] text-gray-400 block uppercase">Gate</span>
                <span className="font-bold text-cyan-300">{flight.gate}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[9px] text-gray-400 block uppercase">Terminal</span>
                <span className="font-bold text-white">{flight.terminal}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[9px] text-gray-400 block uppercase">Baggage</span>
                <span className="font-bold text-white">{flight.baggageCarousel}</span>
              </div>
            </div>

            {flight.delayedReason && (
              <p className="text-[10px] text-amber-300 bg-amber-500/10 p-2 rounded-xl border border-amber-500/20">
                Notice: {flight.delayedReason}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
