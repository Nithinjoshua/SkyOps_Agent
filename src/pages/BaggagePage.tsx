import React from 'react';
import { useApp } from '../context/AppContext';
import { Luggage, CheckCircle2, RefreshCw, Radio, MapPin, Tag } from 'lucide-react';

export const BaggagePage: React.FC = () => {
  const { baggageItems, flights } = useApp();

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-rose-500/30">
        <div>
          <div className="flex items-center gap-2">
            <Luggage className="w-6 h-6 text-rose-400" />
            <h2 className="text-2xl font-extrabold text-white">Smart Baggage Agent (SBA)</h2>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-0.5">Real-time RFID belt tracking & automated carousel rerouting</p>
        </div>

        <div className="px-3 py-2 rounded-xl bg-rose-500/10 text-rose-300 border border-rose-500/30 text-xs font-mono flex items-center gap-1.5">
          <Radio className="w-4 h-4 text-rose-400 animate-ping" /> RFID System Synced
        </div>
      </div>

      {/* Baggage Table / Grid */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white">Active Luggage Transit Streams</h3>

        <div className="space-y-3">
          {baggageItems.map(bag => (
            <div key={bag.id} className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 hover:border-rose-500/30 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Luggage className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{bag.passengerName}</span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-black/40 text-cyan-300 border border-cyan-500/20">
                      {bag.tagNumber}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Flight: <strong className="text-white">{bag.flightNumber}</strong> | Location: <strong className="text-gray-300">{bag.currentLocation}</strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <div className="text-right">
                  <span className="text-gray-400 block text-[10px]">Carousel Assignment</span>
                  <span className="text-rose-400 font-extrabold text-sm">Carousel {bag.targetCarousel}</span>
                  {bag.previousCarousel && (
                    <span className="text-[9px] text-amber-400 block">Auto-Rerouted from {bag.previousCarousel}</span>
                  )}
                </div>

                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase border ${
                  bag.status === 'rerouted' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse' :
                  'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}>
                  {bag.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
