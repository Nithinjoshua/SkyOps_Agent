import React from 'react';
import { useApp } from '../context/AppContext';
import { Activity, Shield, HeartPulse, Bus, Truck, UserCheck, CheckCircle2, Clock } from 'lucide-react';

export const ResourceManagementPage: React.FC = () => {
  const { resources } = useApp();

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-indigo-500/30">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-extrabold text-white">Airport Resource Management Agent (RMA)</h2>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-0.5">Automated dispatch of ground crews, shuttles, wheelchairs & emergency responders</p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 text-xs font-mono">
          {resources.length} Fleet Units Deployed
        </span>
      </div>

      {/* Resource Fleet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {resources.map(res => (
          <div key={res.id} className="glass-panel rounded-3xl p-5 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {res.type === 'shuttle' ? <Bus className="w-5 h-5" /> :
                 res.type === 'medical' ? <HeartPulse className="w-5 h-5" /> :
                 res.type === 'fuel_truck' ? <Truck className="w-5 h-5" /> :
                 <Shield className="w-5 h-5" />}
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-bold uppercase border ${
                res.status === 'dispatched' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse' :
                res.status === 'busy' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' :
                'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              }`}>
                {res.status}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-white text-base">{res.name}</h3>
              <p className="text-xs text-gray-400 mt-1">Assigned Location: <strong className="text-gray-200">{res.location}</strong></p>
            </div>

            {res.assignedFlight && (
              <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5 text-xs font-mono flex items-center justify-between">
                <span className="text-gray-400">Assigned Flight:</span>
                <span className="text-cyan-300 font-bold">{res.assignedFlight}</span>
              </div>
            )}

            <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-2 border-t border-white/5">
              <span>Type: {res.type.replace('_', ' ').toUpperCase()}</span>
              {res.etaMinutes !== undefined && <span className="text-emerald-400 font-bold">ETA: {res.etaMinutes}m</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
