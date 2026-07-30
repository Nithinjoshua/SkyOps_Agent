import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, AlertTriangle, CloudRain, Zap, HeartPulse, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { DisruptionType } from '../types';

export const DisruptionSimModal: React.FC = () => {
  const { isDisruptionModalOpen, setIsDisruptionModalOpen, triggerDisruptionScenario, flights } = useApp();
  const [selectedFlightId, setSelectedFlightId] = useState<string>(flights[0]?.id || 'fl-1');
  const [lastExecuted, setLastExecuted] = useState<string>('');

  if (!isDisruptionModalOpen) return null;

  const scenarios: { id: DisruptionType; title: string; desc: string; icon: any; color: string }[] = [
    {
      id: 'rain_delay',
      title: 'Heavy Rain & Low Visibility (45m Delay)',
      desc: 'Triggers Flight Monitoring Agent -> Reallocates Gate B4 to B12 -> Reroutes Baggage to C7 -> Dispatches Shuttles -> Recalculates Passenger Route.',
      icon: CloudRain,
      color: 'border-cyan-500/40 text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20'
    },
    {
      id: 'thunderstorm_cancel',
      title: 'Severe Thunderstorm & Cancellation',
      desc: 'Triggers Cancellation Broadcast -> Activates Auto-Rebooking AI -> Dispatches Crowd Control Teams to Transfer Desk B.',
      icon: Zap,
      color: 'border-amber-500/40 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20'
    },
    {
      id: 'emergency_landing',
      title: 'Priority Medical / Emergency Landing',
      desc: 'Reserves Emergency Bay E1 -> Deploys Medical Team 1 & Fire Squad -> Locks down Emergency Corridor.',
      icon: HeartPulse,
      color: 'border-red-500/40 text-red-400 bg-red-500/10 hover:bg-red-500/20'
    }
  ];

  const handleRunScenario = (type: DisruptionType) => {
    triggerDisruptionScenario(type, selectedFlightId);
    setLastExecuted(`Executed: ${type.toUpperCase()} on flight ${flights.find(f => f.id === selectedFlightId)?.flightNumber || 'AI302'}`);
    setTimeout(() => {
      setIsDisruptionModalOpen(false);
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="w-full max-w-2xl glass-panel rounded-3xl border border-amber-500/40 overflow-hidden shadow-2xl shadow-amber-500/20 bg-slate-950"
        >
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 animate-pulse">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  Airport Disruption Simulator
                </h3>
                <p className="text-xs text-amber-300 font-mono">Test Autonomous Multi-Agent Cascade Response</p>
              </div>
            </div>
            <button onClick={() => setIsDisruptionModalOpen(false)} className="p-2 rounded-xl bg-slate-900 text-gray-400 hover:text-white border border-white/10">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            
            {/* Target Flight Picker */}
            <div>
              <label className="block text-xs font-mono text-gray-300 mb-2 uppercase">Select Target Flight for Disruption:</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {flights.map(f => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFlightId(f.id)}
                    className={`p-2.5 rounded-xl border text-xs font-mono transition-all flex items-center justify-between ${
                      selectedFlightId === f.id
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                        : 'bg-slate-900 border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span>{f.flightNumber}</span>
                    <span className="text-[10px] text-gray-500">{f.destinationCode}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Scenario Buttons */}
            <div className="space-y-3">
              <span className="block text-xs font-mono text-gray-300 uppercase">Trigger Incident Scenario:</span>
              {scenarios.map(sc => {
                const ScIcon = sc.icon;
                return (
                  <motion.div
                    key={sc.id}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => handleRunScenario(sc.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 ${sc.color}`}
                  >
                    <div className="p-3 rounded-xl bg-black/40 border border-white/10 shrink-0">
                      <ScIcon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-white">{sc.title}</h4>
                        <span className="px-2 py-0.5 rounded bg-black/40 text-[10px] font-mono flex items-center gap-1 text-cyan-400">
                          <Play className="w-2.5 h-2.5 fill-current" /> RUN SIM
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 mt-1 leading-relaxed">{sc.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Last Execution Feedback */}
            {lastExecuted && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono text-center animate-fade-in">
                {lastExecuted}
              </div>
            )}

          </div>

          <div className="p-3 bg-slate-900/80 border-t border-white/10 text-center text-[11px] text-gray-400 font-mono">
            Simulating multi-agent websocket events across 7 AI Agents
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
