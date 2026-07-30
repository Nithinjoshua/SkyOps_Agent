import React from 'react';
import { useApp } from '../context/AppContext';
import { Layers, Plane, CheckCircle2, AlertTriangle, RefreshCw, Lock, Cpu } from 'lucide-react';

export const GateManagementPage: React.FC = () => {
  const { gates, flights, triggerDisruptionScenario } = useApp();

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-amber-500/30">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl font-extrabold text-white">Autonomous Gate Management Agent (GMA)</h2>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-0.5">Real-time gate conflict detection & dynamic reallocation engine</p>
        </div>

        <button
          onClick={() => triggerDisruptionScenario('rain_delay')}
          className="px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4 text-amber-400" /> Auto-Resolve Gate Conflicts
        </button>
      </div>

      {/* Gates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {gates.map(gate => {
          const assignedFlight = flights.find(f => f.id === gate.currentFlightId || f.gate === gate.code);

          return (
            <div
              key={gate.id}
              className={`glass-panel rounded-3xl p-5 border space-y-4 ${
                gate.status === 'occupied' ? 'border-cyan-500/30 bg-cyan-950/20' :
                gate.status === 'maintenance' ? 'border-amber-500/40 bg-amber-950/20' :
                'border-emerald-500/30 bg-emerald-950/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold text-white font-mono">Gate {gate.code}</span>
                  <span className="text-[10px] text-gray-400 font-mono">Terminal {gate.terminal}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase border ${
                  gate.status === 'occupied' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' :
                  gate.status === 'maintenance' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                  'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}>
                  {gate.status}
                </span>
              </div>

              {assignedFlight ? (
                <div className="p-3 rounded-2xl bg-slate-900/90 border border-white/5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-cyan-300">{assignedFlight.flightNumber} ({assignedFlight.airline})</span>
                    <span className="text-gray-400 font-mono">{assignedFlight.scheduledDeparture}</span>
                  </div>
                  <p className="text-xs text-gray-300">{assignedFlight.originCode} → {assignedFlight.destinationCode} ({assignedFlight.destination})</p>
                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 pt-1 border-t border-white/5">
                    <span>Passengers: {assignedFlight.totalPassengers}</span>
                    <span className="text-emerald-400 font-semibold">{assignedFlight.status}</span>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-dashed border-white/10 text-center text-xs text-gray-500 font-mono">
                  Gate Available for Immediate Assignment
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-2 border-t border-white/5">
                <span>Capacity: {gate.capacity} pax</span>
                <span>JetBridge: {gate.hasJetBridge ? 'Yes' : 'No'}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
