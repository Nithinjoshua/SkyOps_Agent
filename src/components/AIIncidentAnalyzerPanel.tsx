import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AgentEngine } from '../agents/AgentEngine';
import type { AIIncidentAnalysisReport } from '../types';
import { Sparkles, Send, CheckCircle2, AlertTriangle, Cpu, Shield, Clock, Users, ArrowRight, Activity, Zap, Navigation, Play, Bot, RefreshCw, Hash, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AIIncidentAnalyzerPanel: React.FC = () => {
  const { flights, gates, baggageItems, resources, triggerDisruptionScenario } = useApp();

  const [input, setInput] = useState<string>('Flight AI302 delayed by 45 minutes due to heavy rain.');
  const [report, setReport] = useState<AIIncidentAnalysisReport | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const sampleInputs = [
    'Flight AI302 delayed by 45 minutes due to heavy rain.',
    'Flight EK512 gate changed from A12 to C18.',
    'Flight BA224 cancelled due to technical issues.',
    'Emergency landing on Runway 2.',
    'Security issue in Terminal 3.',
    'Baggage belt B5 temporarily unavailable.'
  ];

  const handleAnalyze = (textToAnalyze?: string) => {
    const text = textToAnalyze || input;
    if (!text.trim()) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      const fullResult = AgentEngine.analyzeNaturalLanguageIncident(
        text,
        flights,
        gates,
        baggageItems,
        resources
      );

      setReport(fullResult.report);
      setIsAnalyzing(false);

      // Trigger global state update with deduplicated event bus
      triggerDisruptionScenario('rain_delay', flights.find(f => f.flightNumber === fullResult.report.affectedFlightNumber)?.id);
    }, 600);
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-6 lg:p-8 border border-cyan-500/40 shadow-2xl shadow-cyan-500/10 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/30">
            <Sparkles className="w-6 h-6 fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">AI Incident Analysis Engine</h2>
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/40">
                EVENT-DRIVEN DEDUPLICATED LOGIC
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">Enter any airport problem in natural language for instant autonomous resolution</p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono flex items-center gap-1.5">
          <Cpu className="w-4 h-4 text-cyan-400 animate-spin" /> Incident Engine Active
        </div>
      </div>

      {/* Input Box Area */}
      <div className="space-y-3">
        <label className="block text-xs font-mono text-cyan-300 uppercase tracking-wider font-semibold">
          Describe the Airport Problem or Incident:
        </label>
        
        <div className="relative">
          <textarea
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe the airport problem... (e.g. Flight AI302 delayed by 45 minutes due to heavy rain)"
            className="w-full bg-slate-950/90 text-white placeholder-gray-500 p-4 rounded-2xl border border-white/10 focus:outline-none focus:border-cyan-500 text-sm leading-relaxed shadow-inner"
          />

          <button
            onClick={() => handleAnalyze()}
            disabled={isAnalyzing}
            className="absolute bottom-3 right-3 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Analyzing Incident...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" /> Analyze Incident & Launch Agents
              </>
            )}
          </button>
        </div>

        {/* Quick Sample Input Buttons */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-mono text-gray-400">Quick Test Operator Inputs:</span>
          <div className="flex flex-wrap items-center gap-2">
            {sampleInputs.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInput(sample);
                  handleAnalyze(sample);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-white/10 text-cyan-300 hover:text-white text-xs font-mono transition-all text-left"
              >
                "{sample}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Analysis Report Dashboard (If analyzed) */}
      <AnimatePresence>
        {report && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-6 rounded-3xl bg-slate-950/80 border border-cyan-500/40 space-y-6 shadow-xl"
          >
            
            {/* Top Analysis Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 flex items-center gap-1">
                    <Hash className="w-3 h-3" /> {report.incidentId || 'INC-2026-000458'}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    Category: {report.category}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-mono font-bold border ${
                    report.severity === 'Critical' ? 'bg-red-500/20 text-red-300 border-red-500/40' :
                    report.severity === 'High' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                    'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  }`}>
                    Severity: {report.severity} ({report.severityScore}/10)
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mt-2">
                  Reason: <span className="text-cyan-300">{report.reason}</span>
                </h3>
              </div>

              <div className="flex items-center gap-4 text-right font-mono text-xs">
                <div>
                  <span className="text-gray-400 block text-[10px]">AI Confidence Score</span>
                  <span className="text-emerald-400 font-extrabold text-lg">{report.confidenceScore}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[10px]">Est. Recovery Time</span>
                  <span className="text-cyan-400 font-extrabold text-lg">{report.recoveryTime}</span>
                </div>
              </div>
            </div>

            {/* Impact Metric Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/5 space-y-1">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Target Flight</span>
                <span className="text-lg font-extrabold text-cyan-300 font-mono">{report.affectedFlightNumber}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/5 space-y-1">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Targeted Passengers</span>
                <span className="text-lg font-extrabold text-purple-300 font-mono">{report.affectedPassengers}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/5 space-y-1">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Assigned Gate</span>
                <span className="text-lg font-extrabold text-amber-300 font-mono">Gate {report.affectedGate}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/5 space-y-1">
                <span className="text-[10px] text-gray-400 font-mono uppercase block">Delay Duration</span>
                <span className="text-lg font-extrabold text-rose-300 font-mono">+{report.expectedDelayMinutes} mins</span>
              </div>
            </div>

            {/* Activated 10 AI Agents Badge Flow */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="block text-xs font-mono text-cyan-300 uppercase tracking-wider font-semibold">
                  Activated Autonomous AI Agents:
                </span>
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Notification Versioning Active (v1 → v2)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {[
                  { code: 'FMA', name: 'Flight Monitoring' },
                  { code: 'IAA', name: 'Incident Analysis' },
                  { code: 'PNA', name: 'Notification Agent' },
                  { code: 'NAV', name: 'Smart Navigation' },
                  { code: 'CHAT', name: 'Passenger AI Assist' },
                  { code: 'GMA', name: 'Gate Allocation' },
                  { code: 'SBA', name: 'Smart Baggage' },
                  { code: 'RMA', name: 'Resource Dispatch' },
                  { code: 'PFC', name: 'Crowd Control' },
                  { code: 'POR', name: 'Predictive Recovery' }
                ].map((ag, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs font-mono flex items-center justify-between">
                    <div>
                      <span className="font-bold text-cyan-300 block">[{ag.code}]</span>
                      <span className="text-[9px] text-gray-300 line-clamp-1">{ag.name}</span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Action Plan Checklist */}
            <div className="space-y-2">
              <span className="block text-xs font-mono text-cyan-300 uppercase tracking-wider font-semibold">
                AI Autonomous Action Plan Executed:
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-gray-300">
                {report.recommendedActions.map((action, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-900/80 border border-white/5 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
