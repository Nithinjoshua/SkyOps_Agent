import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Navigation, Compass, Coffee, Shield, HeartPulse, BatteryCharging, Luggage, Layers, CheckCircle2, RotateCw } from 'lucide-react';
import { motion } from 'framer-motion';

export const InteractiveAirportMap: React.FC = () => {
  const { pois, currentPassenger, flights } = useApp();
  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [selectedPOIId, setSelectedPOIId] = useState<string>('poi-1'); // Gate B12

  const passengerFlight = flights.find(f => f.flightNumber === currentPassenger.flightNumber) || flights[0];
  const targetGateCode = passengerFlight.gate;

  // Find target POI corresponding to passenger gate
  const targetPOI = pois.find(p => p.name.includes(targetGateCode)) || pois[0];
  const startPOI = pois.find(p => p.id === 'poi-5') || pois[4]; // Security Checkpoint B

  const filteredPOIs = pois.filter(p => p.floor === selectedFloor);

  return (
    <div className="w-full glass-panel rounded-3xl p-4 lg:p-6 border border-cyan-500/30 flex flex-col gap-4 shadow-xl">
      
      {/* Map Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Terminal 3 Indoor Navigation Engine</h3>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-0.5">
            Active Passenger Target: <span className="text-cyan-300 font-bold">Gate {targetGateCode}</span> ({passengerFlight.flightNumber})
          </p>
        </div>

        {/* Floor & Controls Selector */}
        <div className="flex items-center gap-2 bg-slate-900/90 p-1 rounded-xl border border-white/10">
          <div className="flex items-center gap-1 px-2 text-xs font-mono text-gray-400">
            <Layers className="w-3.5 h-3.5" /> Floor:
          </div>
          {[0, 1, 2].map(floorNum => (
            <button
              key={floorNum}
              onClick={() => setSelectedFloor(floorNum)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                selectedFloor === floorNum
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              F{floorNum} {floorNum === 0 ? '(Baggage)' : floorNum === 1 ? '(Gates)' : '(Lounges)'}
            </button>
          ))}
        </div>
      </div>

      {/* Live Route Summary Bar */}
      <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-cyan-200 font-medium">
            Live Path: <strong className="text-white">Security Checkpoint B</strong> → <strong className="text-cyan-300">Gate {targetGateCode}</strong>
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="text-cyan-400 font-bold">Est. Walk: 4 mins</span>
          <span className="text-gray-300">Distance: 320 meters</span>
          <span className="text-gray-300">Steps: 420</span>
        </div>
      </div>

      {/* SVG Interactive Canvas Map */}
      <div className="relative w-full h-[420px] rounded-2xl bg-slate-950 border border-white/10 overflow-hidden flex items-center justify-center">
        
        {/* Floor Blueprint Grid Background */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:20px_20px]" />
        
        {/* Terminal Walls & Concourse Outline SVG */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {/* Concourse Corridor Paths */}
          <path d="M 15 50 L 85 50 M 50 25 L 50 75 M 65 30 L 85 30 M 65 70 L 85 70" stroke="rgba(255,255,255,0.12)" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M 15 50 L 85 50 M 50 25 L 50 75 M 65 30 L 85 30 M 65 70 L 85 70" stroke="rgba(0,240,255,0.2)" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />

          {/* Terminal Zone Labels */}
          <text x="20" y="45" fill="rgba(255,255,255,0.25)" fontSize="3.5" fontFamily="monospace">SECURITY ZONE B</text>
          <text x="45" y="20" fill="rgba(255,255,255,0.25)" fontSize="3.5" fontFamily="monospace">EXECUTIVE LOUNGE CONCOURSE</text>
          <text x="75" y="25" fill="rgba(255,255,255,0.25)" fontSize="3.5" fontFamily="monospace">GATES B1 - B12</text>
          <text x="75" y="75" fill="rgba(255,255,255,0.25)" fontSize="3.5" fontFamily="monospace">GATES A1 - A8</text>

          {/* Animated Active Turn-By-Turn Path Polyline */}
          {selectedFloor === 1 && (
            <>
              <motion.path
                d={`M ${startPOI.x} ${startPOI.y} Q 50 50 ${targetPOI.x} ${targetPOI.y}`}
                stroke="#00F0FF"
                strokeWidth="2"
                fill="none"
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />

              {/* Pulsing Start Marker */}
              <circle cx={startPOI.x} cy={startPOI.y} r="3" fill="#34C759" className="animate-ping" />
              <circle cx={startPOI.x} cy={startPOI.y} r="2" fill="#34C759" />

              {/* Destination Gate Pulse Marker */}
              <circle cx={targetPOI.x} cy={targetPOI.y} r="4" fill="#00F0FF" className="animate-pulse" />
            </>
          )}
        </svg>

        {/* Interactive Overlay POI Markers */}
        {filteredPOIs.map(poi => {
          const isTarget = poi.name.includes(targetGateCode);

          return (
            <motion.div
              key={poi.id}
              onClick={() => setSelectedPOIId(poi.id)}
              style={{ left: `${poi.x}%`, top: `${poi.y}%` }}
              whileHover={{ scale: 1.15 }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-xl border cursor-pointer transition-all flex items-center gap-1.5 z-20 ${
                isTarget
                  ? 'bg-cyan-500 text-slate-950 border-cyan-300 font-bold shadow-lg shadow-cyan-500/50 animate-bounce'
                  : 'bg-slate-900/90 text-gray-200 border-white/20 hover:border-cyan-400'
              }`}
            >
              {poi.category === 'coffee' ? <Coffee className="w-3.5 h-3.5" /> :
               poi.category === 'security' ? <Shield className="w-3.5 h-3.5" /> :
               poi.category === 'medical' ? <HeartPulse className="w-3.5 h-3.5" /> :
               poi.category === 'charging' ? <BatteryCharging className="w-3.5 h-3.5" /> :
               poi.category === 'counter' ? <Luggage className="w-3.5 h-3.5" /> :
               <MapPin className="w-3.5 h-3.5" />}
              
              <span className="text-[11px] font-mono whitespace-nowrap">{poi.name}</span>
            </motion.div>
          );
        })}
      </div>

      {/* Selected POI Detail Card */}
      {selectedPOIId && (
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {(() => {
            const activePoi = pois.find(p => p.id === selectedPOIId) || pois[0];
            return (
              <>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{activePoi.name}</span>
                    <span className="px-2 py-0.5 text-[10px] uppercase font-mono bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/20">
                      {activePoi.category}
                    </span>
                  </div>
                  <p className="text-xs text-gray-300 mt-1">{activePoi.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right font-mono text-xs">
                    <span className="text-cyan-400 font-bold block">{activePoi.walkMinutes} min walk</span>
                    <span className="text-gray-400">Terminal {activePoi.terminal}</span>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

    </div>
  );
};
