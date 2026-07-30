import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, Clock, AlertTriangle, Navigation, PlaneTakeoff, PlaneLanding, Shield, Ticket, Luggage } from 'lucide-react';
import { motion } from 'framer-motion';

export const PassengerTimeline: React.FC = () => {
  const { currentPassenger, flights } = useApp();

  const flight = flights.find(f => f.flightNumber === currentPassenger.flightNumber) || flights[0];

  const timelineSteps = [
    { label: 'Flight Booked', icon: Ticket, description: `Confirmed BP: ${currentPassenger.boardingPassId}` },
    { label: 'Check-in Completed', icon: CheckCircle2, description: `Seat ${currentPassenger.seat} (${currentPassenger.class})` },
    { label: 'Security Cleared', icon: Shield, description: 'Fast Track Security B Cleared' },
    { label: 'Waiting Area', icon: Clock, description: 'Terminal 3 Concourse' },
    { label: 'Gate Changed', icon: AlertTriangle, description: `Reassigned: Gate ${flight.previousGate || 'B4'} → ${flight.gate}`, highlight: true },
    { label: 'Delay Notification', icon: Clock, description: `${flight.delayMinutes || 45}m Delay (${flight.delayedReason || 'Heavy Rain'})`, highlight: true },
    { label: 'Navigation Updated', icon: Navigation, description: `Indoor Path to Gate ${flight.gate} Calculated` },
    { label: 'Boarding Started', icon: PlaneTakeoff, description: `Gate ${flight.gate} Boarding Desk` },
    { label: 'Flight Departed', icon: PlaneTakeoff, description: `Est. ${flight.estimatedDeparture}` },
    { label: 'Flight Arrived', icon: PlaneLanding, description: `Est. ${flight.estimatedArrival}` }
  ];

  const currentStep = currentPassenger.currentStepIndex || 5;

  return (
    <div className="w-full glass-panel rounded-3xl p-5 lg:p-6 border border-cyan-500/30 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h3 className="font-bold text-white text-base">Passenger Journey Timeline</h3>
          <p className="text-xs text-gray-400 font-mono">Live Stage Tracking for {currentPassenger.name} ({flight.flightNumber})</p>
        </div>
        <span className="px-3 py-1 text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-500/30">
          Stage {currentStep + 1} of 10
        </span>
      </div>

      {/* Horizontal Scrollable Timeline Bar */}
      <div className="relative pt-4 pb-2 overflow-x-auto">
        <div className="flex items-center min-w-[900px] justify-between relative px-4">
          
          {/* Timeline Connecting Line */}
          <div className="absolute top-8 left-8 right-8 h-1 bg-slate-800 z-0">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"
              initial={{ width: '0%' }}
              animate={{ width: `${(currentStep / (timelineSteps.length - 1)) * 100}%` }}
              transition={{ duration: 1 }}
            />
          </div>

          {timelineSteps.map((step, idx) => {
            const isCompleted = idx < currentStep;
            const isCurrent = idx === currentStep;
            const StepIcon = step.icon;

            return (
              <div key={idx} className="relative z-10 flex flex-col items-center group w-24">
                
                {/* Node Icon */}
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center border transition-all ${
                    isCurrent
                      ? 'bg-cyan-500 text-slate-950 border-cyan-300 font-bold ring-4 ring-cyan-500/30 animate-bounce'
                      : isCompleted
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                      : step.highlight
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-slate-900 text-gray-500 border-white/10'
                  }`}
                >
                  <StepIcon className="w-4 h-4" />
                </motion.div>

                {/* Node Text Label */}
                <div className="text-center mt-2.5">
                  <span className={`block text-[11px] font-semibold leading-tight ${
                    isCurrent ? 'text-cyan-300 font-bold' : isCompleted ? 'text-emerald-300' : 'text-gray-400'
                  }`}>
                    {step.label}
                  </span>
                  <span className="block text-[9px] text-gray-400 font-mono mt-0.5 line-clamp-1">
                    {step.description}
                  </span>
                </div>

              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
};
