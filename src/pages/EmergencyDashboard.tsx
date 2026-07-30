import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldAlert, HeartPulse, Zap, Lock, AlertTriangle, Radio, CheckCircle2, Siren } from 'lucide-react';
import type { DisruptionType } from '../types';

export const EmergencyDashboard: React.FC = () => {
  const { emergencyMode, emergencyType, triggerDisruptionScenario, resources } = useApp();

  const emergencyScenarios: { id: DisruptionType; title: string; desc: string; icon: any }[] = [
    { id: 'emergency_landing', title: 'Priority 1 Medical Landing', desc: 'Reserves Emergency Bay E1, deploys paramedic squad and fire tender on Runway 27R.', icon: HeartPulse },
    { id: 'thunderstorm_cancel', title: 'Severe Thunderstorm Lockdown', desc: 'Triggers terminal weather warning broadcast and deploys crowd management units.', icon: Zap },
    { id: 'security_alert', title: 'Security Perimeter Protocol', desc: 'Locks fast-track gates, reroutes passenger traffic away from Concourse B.', icon: Lock }
  ];

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className={`glass-panel rounded-3xl p-6 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        emergencyMode ? 'border-red-500/60 bg-red-950/30' : 'border-amber-500/30'
      }`}>
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-red-500/20 text-red-400 border border-red-500/40 animate-pulse">
            <Siren className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-extrabold text-white">Emergency Command Operations Center</h2>
              {emergencyMode && (
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-red-500 text-white rounded-full animate-ping">
                  ACTIVE: {emergencyType}
                </span>
              )}
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">Autonomous First Responder Dispatch & Lockdown Controller</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-3 py-2 rounded-xl bg-red-500/10 text-red-300 border border-red-500/30 text-xs font-mono flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-red-400 animate-ping" /> Emergency Frequency 121.5 MHz
          </div>
        </div>
      </div>

      {/* Emergency Scenario Selector Grid */}
      <div className="space-y-3">
        <h3 className="font-bold text-white text-base">Select Emergency Protocol to Execute:</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {emergencyScenarios.map(sc => {
            const ScIcon = sc.icon;
            return (
              <div
                key={sc.id}
                onClick={() => triggerDisruptionScenario(sc.id)}
                className="glass-panel glass-panel-hover p-5 rounded-3xl border border-red-500/30 hover:border-red-500 cursor-pointer space-y-3"
              >
                <div className="p-3 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 w-fit">
                  <ScIcon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white text-base">{sc.title}</h4>
                <p className="text-xs text-gray-300 leading-relaxed">{sc.desc}</p>
                <button className="w-full py-2 rounded-xl bg-red-500 hover:bg-red-400 text-white font-bold text-xs transition-all shadow-md shadow-red-500/20">
                  Activate Protocol
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active First Responders Stream */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base">Deployed Emergency Responders</h3>

        <div className="space-y-2.5">
          {resources.filter(r => r.type === 'medical' || r.type === 'security' || r.status === 'dispatched').map(res => (
            <div key={res.id} className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{res.name}</h4>
                  <p className="text-gray-400 text-xs">Deployed at: <strong className="text-cyan-300">{res.location}</strong></p>
                </div>
              </div>

              <div className="text-right font-mono">
                <span className="px-2.5 py-0.5 rounded bg-red-500/20 text-red-300 text-[10px] font-bold border border-red-500/30 uppercase">
                  {res.status}
                </span>
                <span className="block text-[10px] text-gray-400 mt-0.5">ETA: {res.etaMinutes || 0} mins</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
