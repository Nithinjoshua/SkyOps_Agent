import React from 'react';
import { ArrowRight, Bot, Cpu, MapPin, Navigation, ShieldCheck, Sparkles, TimerReset, Users } from 'lucide-react';
import { motion } from 'framer-motion';

interface SkyOpsLandingPageProps {
  onStart: () => void;
}

const featureCards = [
  'Single incident input initiates full autonomous navigation',
  'Only affected passengers receive dynamic guidance',
  '10 specialized agents coordinate in real time',
  'Safe rerouting for weather, security, medical, and fire events'
];

const agents = [
  'Incident Analysis Agent',
  'Passenger Identification Agent',
  'Navigation Planning Agent',
  'Gate Navigation Agent',
  'Crowd Optimization Agent',
  'Emergency Response Agent',
  'Accessibility Agent',
  'Passenger Communication Agent',
  'Navigation Monitoring Agent',
  'Mission Control Agent'
];

export const SkyOpsLandingPage: React.FC<SkyOpsLandingPageProps> = ({ onStart }) => {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[32px] border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 lg:p-12 shadow-2xl shadow-cyan-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,240,255,0.18),_transparent_35%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-mono uppercase tracking-[0.25em] text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" /> Autonomous passenger navigation
            </div>
            <div className="space-y-3">
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                SkyOps AI guides every affected passenger safely through airport disruptions.
              </h1>
              <p className="max-w-2xl text-lg text-slate-300">
                Airport operators submit one incident, and the system autonomously analyzes the event, identifies impacted passengers, activates the right agents, and guides them to the correct destination without manual coordination.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={onStart}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-semibold text-slate-950 transition hover:scale-[1.01]"
              >
                Start Navigation <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onStart}
                className="rounded-2xl border border-white/10 bg-slate-900/80 px-5 py-3 font-semibold text-slate-100 transition hover:border-cyan-400/40"
              >
                Airport Console
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-mono uppercase tracking-[0.2em] text-cyan-300">Live Mission Preview</p>
                <h2 className="mt-2 text-xl font-semibold text-white">Flight AI302 • Gate Change</h2>
              </div>
              <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-mono text-emerald-300">
                Active routing
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Navigation className="h-4 w-4" /> <span className="text-sm font-semibold">Destination</span>
                </div>
                <p className="mt-2 text-lg font-semibold text-white">Gate B12 • Waiting Area</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Users className="h-4 w-4" /> <span className="text-sm font-semibold">Affected Passengers</span>
                </div>
                <p className="mt-2 text-lg font-semibold text-white">284 passengers guided automatically</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <div className="flex items-center gap-2 text-cyan-300">
                  <TimerReset className="h-4 w-4" /> <span className="text-sm font-semibold">Estimated Arrival</span>
                </div>
                <p className="mt-2 text-lg font-semibold text-white">4 minutes • 320 meters • live updates</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <ShieldCheck className="h-5 w-5" />
            <h2 className="text-xl font-semibold text-white">Why SkyOps AI</h2>
          </div>
          <p className="mt-4 text-slate-300">
            The platform focuses strictly on autonomous passenger navigation during disruptions. It removes unnecessary operational noise and keeps the experience centered on safe guidance, fast decisions, and clear coordination.
          </p>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
          <div className="flex items-center gap-2 text-cyan-300">
            <Cpu className="h-5 w-5" />
            <h2 className="text-xl font-semibold text-white">How it works</h2>
          </div>
          <ol className="mt-4 space-y-3 text-slate-300">
            <li>1. An operator enters an incident in the airport console.</li>
            <li>2. The system analyzes the message and extracts the relevant route decision.</li>
            <li>3. The correct agents activate and calculate the safe navigation plan.</li>
            <li>4. Affected passengers receive live updates until the mission is complete.</li>
          </ol>
        </div>
      </section>

      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-cyan-300">
          <Bot className="h-5 w-5" />
          <h2 className="text-xl font-semibold text-white">Core features</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {featureCards.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-300">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6">
        <div className="flex items-center gap-2 text-cyan-300">
          <MapPin className="h-5 w-5" />
          <h2 className="text-xl font-semibold text-white">AI agent overview</h2>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <div key={agent} className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4 text-sm text-slate-200">
              {agent}
            </div>
          ))}
        </div>
      </section>

      <footer className="rounded-[28px] border border-white/10 bg-slate-900/70 p-6 text-center text-sm text-slate-400">
        SkyOps AI is designed for modern airport control rooms where one incident can trigger autonomous, passenger-safe navigation in seconds.
      </footer>
    </div>
  );
};
