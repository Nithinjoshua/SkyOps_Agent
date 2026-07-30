import React from 'react';
import { useApp } from '../context/AppContext';
import { Plane, Shield, Activity, Users, AlertTriangle, CheckCircle2, Layers, Cpu, Radio, Zap, ArrowUpRight, CloudRain, Clock, RefreshCw, Search, Navigation, Bot, TrendingUp, Hash, Check } from 'lucide-react';
import { AIIncidentAnalyzerPanel } from '../components/AIIncidentAnalyzerPanel';
import { motion } from 'framer-motion';

export const AdminDashboard: React.FC = () => {
  const { flights, gates, resources, agentLogs, notifications, incidents, resolveIncident, setIsDisruptionModalOpen } = useApp();

  const totalFlights = 248;
  const activeFlights = flights.length;
  const delayedFlights = flights.filter(f => f.status === 'Delayed').length;
  const cancelledFlights = flights.filter(f => f.status === 'Cancelled').length;
  const boardingFlights = flights.filter(f => f.status === 'Boarding').length;

  const agentList = [
    { name: '1. Flight Monitoring Agent', code: 'FMA', status: 'Optimal', latency: '12ms', color: 'text-cyan-400' },
    { name: '2. Incident Analysis Agent', code: 'IAA', status: 'Optimal', latency: '15ms', color: 'text-orange-400' },
    { name: '3. Passenger Notification Agent', code: 'PNA', status: 'Optimal', latency: '18ms', color: 'text-blue-400' },
    { name: '4. Smart Navigation Agent', code: 'NAV', status: 'Optimal', latency: '14ms', color: 'text-emerald-400' },
    { name: '5. Passenger Assistance AI Agent', code: 'CHAT', status: 'Optimal', latency: '24ms', color: 'text-purple-400' },
    { name: '6. Gate Allocation Agent', code: 'GMA', status: 'Optimal', latency: '16ms', color: 'text-amber-400' },
    { name: '7. Smart Baggage Management Agent', code: 'SBA', status: 'Optimal', latency: '20ms', color: 'text-rose-400' },
    { name: '8. Airport Resource Management Agent', code: 'RMA', status: 'Optimal', latency: '15ms', color: 'text-indigo-400' },
    { name: '9. Passenger Flow & Crowd Agent', code: 'PFC', status: 'Optimal', latency: '19ms', color: 'text-teal-400' },
    { name: '10. Predictive Operations & Recovery', code: 'POR', status: 'Optimal', latency: '22ms', color: 'text-pink-400' }
  ];

  return (
    <div className="space-y-6 py-4">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-indigo-500/30">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-extrabold text-white">Airport Control Operations Center</h2>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-1">10 Autonomous AI Agents Network Command HUD</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-emerald-400 animate-ping" /> Live Telemetry Active
          </div>
        </div>
      </div>

      {/* Overview Stat Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: 'Total Flights', val: totalFlights, color: 'text-white' },
          { label: 'Active Monitored', val: activeFlights, color: 'text-cyan-400' },
          { label: 'Delayed Flights', val: delayedFlights, color: 'text-amber-400' },
          { label: 'Cancelled Flights', val: cancelledFlights, color: 'text-red-400' },
          { label: 'Boarding Active', val: boardingFlights, color: 'text-emerald-400' },
          { label: 'Passenger Count', val: '42,890', color: 'text-purple-400' }
        ].map((st, i) => (
          <div key={i} className="p-4 rounded-2xl glass-panel border border-white/10 space-y-1">
            <span className="text-[10px] text-gray-400 font-mono uppercase block">{st.label}</span>
            <span className={`text-2xl font-extrabold font-mono ${st.color}`}>{st.val}</span>
          </div>
        ))}
      </div>

      {/* Primary Natural Language AI Problem Entry Panel */}
      <AIIncidentAnalyzerPanel />

      {/* Active Incidents Control Grid (UUID Tracking & Deduplication Control) */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">Active Operational Incidents & UUID Telemetry</h3>
          </div>
          <span className="text-xs font-mono text-cyan-400">{incidents.filter(i => i.status === 'Active').length} Active Incidents</span>
        </div>

        <div className="space-y-3">
          {incidents.map(inc => (
            <div key={inc.id} className="p-4 rounded-2xl bg-slate-900/90 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                    {inc.id}
                  </span>
                  <span className="font-bold text-white text-sm">{inc.category}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${
                    inc.status === 'Active' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}>
                    {inc.status}
                  </span>
                </div>
                <p className="text-xs text-gray-300">
                  Reason: <strong>{inc.reason}</strong> | Target Flights: <strong className="text-cyan-300">{inc.affectedFlightNumbers.join(', ')}</strong>
                </p>
                <div className="flex items-center gap-3 text-[10px] font-mono text-gray-400 pt-1">
                  <span>Created: {inc.createdTime}</span>
                  <span>Est. Recovery: {inc.expectedRecoveryTime}</span>
                  <span>Severity: {inc.severityScore}/10 ({inc.severity})</span>
                </div>
              </div>

              {inc.status === 'Active' ? (
                <button
                  onClick={() => resolveIncident(inc.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 shrink-0 shadow-md shadow-emerald-500/20"
                >
                  <Check className="w-4 h-4" /> Mark Incident Resolved
                </button>
              ) : (
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-4 h-4" /> Resolved at {inc.resolvedTime || '16:45'}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 10 AI Agents Health & Live Execution Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* AI Agents Health Panel */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <h3 className="font-bold text-white text-sm">10 Autonomous AI Agents</h3>
            </div>
            <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
              ALL 10 ONLINE
            </span>
          </div>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {agentList.map((ag, i) => (
              <div key={i} className="p-2.5 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-bold font-mono ${ag.color}`}>{ag.code}</span>
                    <span className="font-semibold text-white text-[11px] line-clamp-1">{ag.name}</span>
                  </div>
                  <span className="text-[9px] text-gray-400 font-mono">Latency: {ag.latency}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono shrink-0">
                  <CheckCircle2 className="w-3 h-3" /> Optimal
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Multi-Agent Communication Log Stream */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 border border-white/10 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-white text-sm">Real-Time 10-Agent Communication Logs</h3>
            </div>
            <span className="text-[10px] text-gray-400 font-mono">Message Bus Telemetry</span>
          </div>

          <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
            {agentLogs.map(log => (
              <div key={log.id} className="p-3 rounded-2xl bg-slate-900/90 border border-white/5 text-xs font-mono space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold text-[10px] border border-cyan-500/30">
                      [{log.agentCode}] {log.agentName}
                    </span>
                    <span className="text-amber-400 font-bold">{log.action}</span>
                  </div>
                  <span className="text-[10px] text-gray-500">{log.timestamp}</span>
                </div>
                <p className="text-gray-300 text-[11px] font-sans leading-relaxed">{log.details}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Terminal Gate Utilization & Ground Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Gate Utilization Grid */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-white text-sm">Terminal 3 Gate Utilization Grid</h3>
            </div>
            <span className="text-[10px] text-gray-400 font-mono">{gates.length} Gates Monitored</span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">
            {gates.map(g => (
              <div
                key={g.id}
                className={`p-3 rounded-2xl border text-xs font-mono space-y-1 ${
                  g.status === 'occupied' ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-300' :
                  g.status === 'maintenance' ? 'bg-amber-500/10 border-amber-500/40 text-amber-300' :
                  'bg-emerald-500/10 border-emerald-500/40 text-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-sm text-white">Gate {g.code}</span>
                  <span className="uppercase text-[9px] px-1.5 py-0.5 rounded bg-black/40 font-bold">{g.status}</span>
                </div>
                <p className="text-[10px] text-gray-400">Cap: {g.capacity} pax</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ground Resources Fleet Status */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white text-sm">Dispatched Ground Fleet & Staff</h3>
            </div>
            <span className="text-[10px] text-gray-400 font-mono">{resources.length} Fleet Units</span>
          </div>

          <div className="space-y-2.5">
            {resources.map(r => (
              <div key={r.id} className="p-3 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-white">{r.name}</h4>
                  <p className="text-[10px] text-gray-400">Location: {r.location}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold ${
                    r.status === 'dispatched' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {r.status}
                  </span>
                  {r.etaMinutes !== undefined && (
                    <span className="text-[9px] text-gray-400 block font-mono">ETA: {r.etaMinutes}m</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
