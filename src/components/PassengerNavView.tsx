import React from 'react';
import { useApp } from '../context/AppContext';
import { Navigation, MapPin, Clock, ArrowRight, ArrowUp, CornerUpRight, ShieldAlert, User, Accessibility, Flag } from 'lucide-react';
import { motion } from 'framer-motion';

export const PassengerNavView: React.FC = () => {
  const { passengers, selectedPassenger, setSelectedPassenger, activeIncident, activeNavPlan } = useApp();

  if (!activeNavPlan) return null;

  const affectedPassengers = passengers.filter((passenger) => passenger.isAffected);
  const activePassenger = affectedPassengers.find((passenger) => passenger.id === selectedPassenger.id) ?? affectedPassengers[0] ?? selectedPassenger;

  const statusTone =
    activeNavPlan.status === 'Navigating'
      ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30'
      : activeNavPlan.status === 'Rerouted'
        ? 'bg-amber-500/15 text-amber-300 border-amber-400/30'
        : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';

  return (
    <div className="space-y-5">
      <div className="glass-panel rounded-3xl border border-white/10 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-cyan-300">
              <Navigation className="h-4 w-4" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em]">Passenger Navigation Operations</p>
            </div>
            <h3 className="mt-2 text-xl font-semibold text-white">Live route guidance for affected passengers</h3>
            <p className="mt-1 text-sm text-slate-400">
              {activeIncident?.operatorAnnouncement || 'The system is monitoring the current incident and presenting the safest available path.'}
            </p>
          </div>
          <div className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${statusTone}`}>
            <span className="h-2 w-2 rounded-full bg-current" />
            {activeNavPlan.status}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[300px_minmax(0,1fr)_360px]">
        <div className="glass-panel rounded-3xl border border-white/10 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">Affected passengers</p>
              <h4 className="text-base font-semibold text-white">Operations queue</h4>
            </div>
            <div className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
              {affectedPassengers.length}
            </div>
          </div>

          {affectedPassengers.length > 0 ? (
            <div className="space-y-2.5">
              {affectedPassengers.map((passenger) => (
                <button
                  key={passenger.id}
                  onClick={() => setSelectedPassenger(passenger)}
                  className={`w-full rounded-2xl border p-3 text-left transition ${
                    activePassenger.id === passenger.id
                      ? 'border-cyan-400/40 bg-cyan-500/10 shadow-lg shadow-cyan-500/10'
                      : 'border-white/10 bg-slate-950/70 hover:border-cyan-400/20 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{passenger.name}</p>
                      <p className="text-xs text-slate-400">{passenger.flightNumber} • Seat {passenger.seat}</p>
                    </div>
                    <div className="rounded-full bg-amber-500/10 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.25em] text-amber-300">
                      {passenger.gate}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {passenger.currentLocation}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-5 text-center text-sm text-slate-400">
              No affected passengers are currently linked to an active route.
            </div>
          )}
        </div>

        <div className="glass-panel rounded-3xl border border-white/10 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">Route overview</p>
              <h4 className="text-lg font-semibold text-white">{activePassenger.name}</h4>
              <p className="mt-1 text-sm text-slate-400">
                Flight {activePassenger.flightNumber} • {activePassenger.gate} • Terminal {activePassenger.terminal}
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-300">
              {activeNavPlan.estimatedWalkingMinutes} min walk
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                <Clock className="h-3.5 w-3.5 text-cyan-400" />
                Route time
              </div>
              <p className="mt-2 text-lg font-semibold text-white">{activeNavPlan.estimatedWalkingMinutes} min</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                Distance
              </div>
              <p className="mt-2 text-lg font-semibold text-white">{activeNavPlan.distanceMeters} m</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-3">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
                <Accessibility className="h-3.5 w-3.5 text-cyan-400" />
                Access
              </div>
              <p className="mt-2 text-lg font-semibold text-white">
                {activeNavPlan.isAccessibleRoute ? 'Step-free' : 'Standard'}
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3">
            <div className="flex items-center justify-between text-sm text-cyan-200">
              <span>From {activeNavPlan.startLocation}</span>
              <ArrowRight className="h-4 w-4" />
              <span>{activeNavPlan.destination}</span>
            </div>
            {activeNavPlan.hazardAvoided && (
              <div className="mt-2 flex items-center gap-2 text-sm text-amber-300">
                <ShieldAlert className="h-4 w-4" />
                Hazard avoided: {activeNavPlan.hazardAvoided}
              </div>
            )}
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">Instruction timeline</p>
              <div className="rounded-full border border-white/10 bg-slate-950/70 px-2.5 py-1 text-[11px] text-slate-400">
                {activeNavPlan.turnInstructions.length} steps
              </div>
            </div>
            <div className="space-y-2.5">
              {activeNavPlan.turnInstructions.map((step) => (
                <div key={step.id} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-3">
                  <div className="mt-0.5 rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-2 text-cyan-300">
                    {step.iconType === 'destination' ? <Flag className="h-4 w-4" /> : step.iconType === 'hazard' ? <ShieldAlert className="h-4 w-4" /> : step.iconType === 'right' ? <CornerUpRight className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{step.text}</p>
                    <p className="mt-1 text-xs text-slate-400">{step.distanceMeters} m remaining</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl border border-white/10 p-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">Indoor map</p>
              <h4 className="text-base font-semibold text-white">Terminal 3 guidance view</h4>
            </div>
            <div className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
              Live monitoring
            </div>
          </div>

          <div className="relative mt-4 h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00f0ff_1px,transparent_1px)] [background-size:20px_20px]" />

            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 15 50 L 85 50 M 50 25 L 50 75 M 65 30 L 85 30 M 65 70 L 85 70" stroke="rgba(255,255,255,0.12)" strokeWidth="8" fill="none" strokeLinecap="round" />
              <path d="M 15 50 L 85 50 M 50 25 L 50 75 M 65 30 L 85 30 M 65 70 L 85 70" stroke="rgba(0,240,255,0.22)" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />

              {activeNavPlan.pathPoints.length >= 2 && (
                <motion.path
                  d={`M ${activeNavPlan.pathPoints[0].x} ${activeNavPlan.pathPoints[0].y} ` + activeNavPlan.pathPoints.slice(1).map((point) => `L ${point.x} ${point.y}`).join(' ')}
                  stroke="#00F0FF"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="4 4"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              )}

              <circle cx={activeNavPlan.pathPoints[0].x} cy={activeNavPlan.pathPoints[0].y} r="3" fill="#34C759" className="animate-ping" />
              <circle cx={activeNavPlan.pathPoints[0].x} cy={activeNavPlan.pathPoints[0].y} r="2" fill="#34C759" />
              <circle
                cx={activeNavPlan.pathPoints[activeNavPlan.pathPoints.length - 1].x}
                cy={activeNavPlan.pathPoints[activeNavPlan.pathPoints.length - 1].y}
                r="4"
                fill="#00F0FF"
                className="animate-pulse"
              />
            </svg>

            <div className="absolute left-3 top-3 rounded-xl border border-white/10 bg-slate-900/90 px-3 py-2 text-[11px] font-mono text-slate-300">
              <p className="text-emerald-400">● Start: {activeNavPlan.startLocation}</p>
              <p className="mt-1 text-cyan-300">● Destination: {activeNavPlan.destination}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/70 p-3 text-sm text-slate-400">
            <User className="h-4 w-4 text-cyan-400" />
            Guidance is being delivered through the navigation monitoring agent with real-time rerouting support.
          </div>
        </div>
      </div>
    </div>
  );
};