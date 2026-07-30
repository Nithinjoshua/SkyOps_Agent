import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Play, CheckCircle2, AlertTriangle, Navigation, Shield, Users, ArrowRight, RefreshCw, Cpu, Flame, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AirportIncidentConsole: React.FC = () => {
  const { processIncidentInput, activeIncident, activeNavPlan, setActiveTab } = useApp();

  const [input, setInput] = useState<string>('Flight AI302 delayed by 45 minutes because of heavy rain.');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('AI Mission Control Active...');

  const sampleInputs = [
    'Flight AI302 delayed by 45 minutes because of heavy rain.',
    'Flight EK421 gate changed from A12 to C8.',
    'Flight BA210 cancelled due to technical issues.',
    'Security incident near Gate B15.',
    'Emergency landing on Runway 2.'
  ];

  const handleSubmit = async (textToSubmit?: string) => {
    const text = textToSubmit || input;
    if (!text.trim()) return;

    setIsProcessing(true);
    setStatusMessage('Initializing AI Navigation Engine...');

    try {
      setStatusMessage('AI Mission Control Active...');
      const result = await processIncidentInput(text);
      setStatusMessage(result.workflowStatus || 'Passenger Navigation Ready...');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full glass-panel rounded-3xl p-6 lg:p-8 border border-cyan-500/40 shadow-2xl shadow-cyan-500/10 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/30">
            <Navigation className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">Airport Incident Console</h2>
            <p className="text-xs text-gray-400 font-mono mt-0.5">Single-Input Mission Control Navigation Orchestrator</p>
          </div>
        </div>

        <div className="px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono flex items-center gap-1.5">
          <Cpu className="w-4 h-4 text-cyan-400 animate-spin" /> {statusMessage}
        </div>
      </div>

      {/* Input Box Area */}
      <div className="space-y-3">
        <label className="block text-xs font-mono text-cyan-300 uppercase tracking-wider font-semibold">
          Describe the Airport Incident:
        </label>
        
        <div className="relative">
          <textarea
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe the airport incident... (e.g. Flight AI302 delayed by 45 minutes because of heavy rain)"
            className="w-full bg-slate-950/90 text-white placeholder-gray-500 p-4 rounded-2xl border border-white/10 focus:outline-none focus:border-cyan-500 text-sm leading-relaxed shadow-inner"
          />

          <button
            onClick={() => handleSubmit()}
            disabled={isProcessing}
            className="absolute bottom-3 right-3 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs transition-all shadow-lg shadow-cyan-500/25 flex items-center gap-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Analyzing Airport Incident...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" /> Analyze Incident & Start Navigation
              </>
            )}
          </button>
        </div>

        {/* Preset Sample Buttons */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-mono text-gray-400">Example Incident Inputs:</span>
          <div className="flex flex-wrap items-center gap-2">
            {sampleInputs.map((sample, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInput(sample);
                  handleSubmit(sample);
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-white/10 text-cyan-300 hover:text-white text-xs font-mono transition-all text-left"
              >
                "{sample}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Incident & Navigation Summary */}
      {activeIncident && activeNavPlan && (
        <div className="p-6 rounded-3xl bg-slate-950/80 border border-cyan-500/40 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  {activeIncident.id}
                </span>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  Type: {activeIncident.incidentType}
                </span>
                <span className={`px-2.5 py-0.5 rounded-md text-xs font-mono font-bold border ${
                  activeIncident.severity === 'Critical' ? 'bg-red-500/20 text-red-300 border-red-500/40' :
                  activeIncident.severity === 'High' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                  'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                }`}>
                  Severity: {activeIncident.severity}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">
                Reason: <span className="text-cyan-300">{activeIncident.reason}</span>
              </h3>
            </div>

            <button
              onClick={() => setActiveTab('navigation')}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20 flex items-center gap-2"
            >
              Open Live Passenger Navigation <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-2xl bg-slate-900 border border-white/5">
              <span className="text-[10px] text-gray-400 uppercase font-mono block">Affected Flight</span>
              <span className="text-lg font-extrabold text-cyan-300 font-mono">{activeIncident.affectedFlightNumber}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900 border border-white/5">
              <span className="text-[10px] text-gray-400 uppercase font-mono block">Affected Passengers</span>
              <span className="text-lg font-extrabold text-purple-300 font-mono">{activeIncident.affectedPassengerCount}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900 border border-white/5">
              <span className="text-[10px] text-gray-400 uppercase font-mono block">Nav Destination</span>
              <span className="text-lg font-extrabold text-amber-300 font-mono">{activeNavPlan.destination}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900 border border-white/5">
              <span className="text-[10px] text-gray-400 uppercase font-mono block">Est. Walking Time</span>
              <span className="text-lg font-extrabold text-emerald-400 font-mono">{activeNavPlan.estimatedWalkingMinutes} mins ({activeNavPlan.distanceMeters}m)</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
