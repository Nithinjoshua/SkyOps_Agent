import React from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, CheckCircle2, Activity, Shield, Navigation, Users, Flame, Accessibility, Bot, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export const ActiveAgentPipeline: React.FC = () => {
  const { agentLogs, activeIncident } = useApp();

  const navigationAgents = [
    { code: 'IAA', name: '1. Incident Analysis Agent', desc: 'Reads incident, classifies category & severity, broadcasts event.', icon: Shield, color: 'text-orange-400 border-orange-500/30 bg-orange-500/10' },
    { code: 'PIA', name: '2. Passenger Identification Agent', desc: 'Filters affected passengers (e.g. AI302), ignores unaffected flights.', icon: Users, color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
    { code: 'MCA', name: '3. Mission Control Agent', desc: 'Orchestrates Agents 4-10, monitors progress, completes mission.', icon: Cpu, color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
    { code: 'RPA', name: '4. Route Planning Agent', desc: 'Calculates shortest indoor path avoiding concourse congestion.', icon: Navigation, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
    { code: 'GNA', name: '5. Gate Navigation Agent', desc: 'Guides passengers to new gates, waiting areas, or rebooking counters.', icon: Activity, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
    { code: 'CMA', name: '6. Crowd Management Agent', desc: 'Monitors passenger density & selects alternate bypass routes.', icon: Users, color: 'text-teal-400 border-teal-500/30 bg-teal-500/10' },
    { code: 'ENA', name: '7. Emergency Navigation Agent', desc: 'Reroutes passengers safely away from fire, security & medical hazards.', icon: Flame, color: 'text-red-400 border-red-500/30 bg-red-500/10' },
    { code: 'ANA', name: '8. Accessibility Navigation Agent', desc: 'Selects step-free elevator & ramp routes for elderly/wheelchair users.', icon: Accessibility, color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
    { code: 'PCA', name: '9. Passenger Communication Agent', desc: 'Formats and sends turn-by-turn live navigation alerts.', icon: Bot, color: 'text-pink-400 border-pink-500/30 bg-pink-500/10' },
    { code: 'NMA', name: '10. Navigation Monitoring Agent', desc: 'Tracks live passenger position; auto-recalculates on wrong turns.', icon: Eye, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-cyan-400" />
            <h2 className="text-2xl font-extrabold text-white">10 Internal Mission Control Agents</h2>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-0.5">Mission Control coordinates all agents internally for each incident</p>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-mono flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Internal Agent Workflow Active
        </div>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {navigationAgents.map((ag, idx) => {
          const AgIcon = ag.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -2 }}
              className={`p-5 rounded-3xl border glass-panel space-y-3 ${ag.color}`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-2xl bg-black/40 border border-white/10">
                  <AgIcon className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/40 border border-white/10">
                  [{ag.code}]
                </span>
              </div>

              <div>
                <h4 className="font-bold text-white text-sm">{ag.name}</h4>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed">{ag.desc}</p>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-emerald-400">
                <span>Task Active</span>
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Real-Time Agent Logs Telemetry Stream */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="font-bold text-white text-base">Mission Control Collaboration Stream</h3>

        <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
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
  );
};
