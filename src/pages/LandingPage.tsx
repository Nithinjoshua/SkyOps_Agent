import React from 'react';
import { useApp } from '../context/AppContext';
import { Plane, Cpu, Shield, Navigation, Bot, AlertTriangle, ArrowRight, Zap, CheckCircle2, Layers, Activity, Search, Users, TrendingUp } from 'lucide-react';
import { AIIncidentAnalyzerPanel } from '../components/AIIncidentAnalyzerPanel';
import { motion } from 'framer-motion';

export const LandingPage: React.FC = () => {
  const { setActiveNavTab, setCurrentRole, setIsDisruptionModalOpen } = useApp();

  const agents = [
    { name: '1. Flight Monitoring Agent', code: 'FMA', desc: 'Monitors incoming/outgoing flights, delays, cancellations, gate updates, and arrivals/departures in real time.', icon: Plane, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
    { name: '2. Incident Analysis Agent', code: 'IAA', desc: 'Evaluates disruption type, calculates delay duration, affected passenger counts, operational impact & severity scores.', icon: Search, color: 'text-orange-400 border-orange-500/30 bg-orange-500/10' },
    { name: '3. Passenger Notification Agent', code: 'PNA', desc: 'Sends instant alerts across Push, SMS, Email & Airport Display Screens with delay reasons & new boarding times.', icon: Shield, color: 'text-blue-400 border-blue-500/30 bg-blue-500/10' },
    { name: '4. Smart Navigation Agent', code: 'NAV', desc: 'Provides turn-by-turn indoor airport map guidance, calculates shortest routes, and recalculates upon gate changes.', icon: Navigation, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
    { name: '5. Passenger Assistance AI Agent', code: 'CHAT', desc: 'ChatGPT-style travel assistant providing answers on gates, delays, lounges, dining, restrooms & wheelchair help.', icon: Bot, color: 'text-purple-400 border-purple-500/30 bg-purple-500/10' },
    { name: '6. Gate Allocation Agent', code: 'GMA', desc: 'Optimizes gate assignments, eliminates gate conflicts, reduces aircraft parking congestion & updates displays.', icon: Layers, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
    { name: '7. Smart Baggage Management Agent', code: 'SBA', desc: 'Tracks luggage location, reroutes baggage automatically after gate changes, and notifies passengers.', icon: Zap, color: 'text-rose-400 border-rose-500/30 bg-rose-500/10' },
    { name: '8. Airport Resource Management Agent', code: 'RMA', desc: 'Coordinates ground staff, sanitation teams, fuel trucks, shuttles, wheelchairs & emergency personnel.', icon: Activity, color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
    { name: '9. Passenger Flow & Crowd Agent', code: 'PFC', desc: 'Monitors crowd density, detects overcrowded concourses, balances passenger traffic & opens fast-track security.', icon: Users, color: 'text-teal-400 border-teal-500/30 bg-teal-500/10' },
    { name: '10. Predictive Operations & Recovery', code: 'POR', desc: 'Forecasts weather disruptions, predicts recovery timeframes, suggests rescheduling & generates AI executive reports.', icon: TrendingUp, color: 'text-pink-400 border-pink-500/30 bg-pink-500/10' }
  ];

  return (
    <div className="space-y-16 py-6">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden glass-panel rounded-3xl p-8 lg:p-14 border border-cyan-500/30 shadow-2xl shadow-cyan-500/10 text-center">
        
        {/* Background Radial Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold uppercase tracking-widest">
            <Cpu className="w-4 h-4 animate-spin" /> Autonomous Multi-Agent Operations System (10 AI Agents)
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Smart Airport Operations & <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 glow-cyan">
              Autonomous Passenger Navigation
            </span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
            SkyOps AI coordinates 10 specialized AI agents in real time to detect disruptions, analyze severity, notify passengers, calculate indoor routes, reallocate gates, reroute baggage, balance crowd density, and predict recovery.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setCurrentRole('passenger');
                setActiveNavTab('dashboard');
              }}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm transition-all shadow-xl shadow-cyan-500/25 flex items-center gap-2"
            >
              Passenger Portal <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setCurrentRole('admin');
                setActiveNavTab('dashboard');
              }}
              className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 text-sm font-semibold transition-all flex items-center gap-2"
            >
              Airport Command Center <Shield className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Operational Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-left">
          {[
            { label: 'Active AI Agents', val: '10 Autonomous', sub: 'Sub-second real-time sync' },
            { label: 'Gate Conflict Rate', val: '0.00%', sub: 'Dynamic GMA Allocation' },
            { label: 'Baggage Reroute Sync', val: '100% RFID', sub: 'SBA Automated Tracking' },
            { label: 'Crowd Balancing Index', val: '97.4%', sub: 'PFC Flow Control' }
          ].map((stat, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-950/60 border border-white/5">
              <span className="text-[11px] text-gray-400 font-mono block uppercase">{stat.label}</span>
              <span className="text-xl font-extrabold text-cyan-400 font-mono mt-1 block">{stat.val}</span>
              <span className="text-[10px] text-emerald-400 font-mono">{stat.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Flagship Single Intelligent Input AI Incident Analyzer Panel */}
      <AIIncidentAnalyzerPanel />

      {/* 10 AI Agents Architecture Grid */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">10 Specialized Autonomous AI Agents</h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto">
            Each agent operates independently yet collaborates seamlessly over an event bus to handle airport disruptions without human intervention.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent, idx) => {
            const AgentIcon = agent.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className={`p-6 rounded-3xl border glass-panel glass-panel-hover flex flex-col justify-between ${agent.color}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-2xl bg-black/40 border border-white/10">
                      <AgentIcon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-black/40 border border-white/10">
                      {agent.code}
                    </span>
                  </div>
                  <h3 className="font-bold text-white text-base mb-2">{agent.name}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{agent.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-emerald-400">
                  <span>Status: Active</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 10-Step Autonomous Workflow Diagram */}
      <section className="glass-panel rounded-3xl p-6 lg:p-8 border border-white/10 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white">Complete 10-Agent Autonomous Workflow</h2>
          <p className="text-xs text-gray-400">Step-by-step cascade from incident detection to full recovery</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-center">
          {[
            { step: '1. Flight Monitoring', desc: 'FMA detects disruption' },
            { step: '2. Incident Analysis', desc: 'IAA determines impact & severity' },
            { step: '3. Passenger Alert', desc: 'PNA dispatches Push, SMS & HUD' },
            { step: '4. Smart Navigation', desc: 'NAV calculates indoor route' },
            { step: '5. AI Assistance', desc: 'CHAT answers Q&A naturally' },
            { step: '6. Gate Allocation', desc: 'GMA reassigns gate' },
            { step: '7. Smart Baggage', desc: 'SBA reroutes carousel luggage' },
            { step: '8. Resource Management', desc: 'RMA dispatches ground fleet' },
            { step: '9. Crowd Control', desc: 'PFC balances passenger flow' },
            { step: '10. Predictive Recovery', desc: 'POR predicts recovery timeline' }
          ].map((w, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-slate-900/80 border border-cyan-500/20 space-y-1.5">
              <span className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 mx-auto flex items-center justify-center font-mono font-bold text-xs">
                {idx + 1}
              </span>
              <h4 className="font-bold text-xs text-white leading-tight">{w.step}</h4>
              <p className="text-[9px] text-gray-400 leading-tight">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
