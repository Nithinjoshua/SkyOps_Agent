import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, AreaChart, Area, LineChart, Line } from 'recharts';
import { BarChart3, TrendingUp, Users, Clock, ShieldCheck, Zap, Cpu } from 'lucide-react';

export const AnalyticsPage: React.FC = () => {
  const delayReasons = [
    { reason: 'Severe Weather', count: 45, color: '#00F0FF' },
    { reason: 'Air Traffic Control', count: 25, color: '#3B82F6' },
    { reason: 'Gate Congestion', count: 15, color: '#FF9F0A' },
    { reason: 'Technical Maintenance', count: 10, color: '#FF453A' },
    { reason: 'Security Screening', count: 5, color: '#34C759' }
  ];

  const hourlyPassengerTraffic = [
    { hour: '06:00', passengers: 2100, crowdIndex: 40 },
    { hour: '08:00', passengers: 4500, crowdIndex: 68 },
    { hour: '10:00', passengers: 6200, crowdIndex: 85 },
    { hour: '12:00', passengers: 5800, crowdIndex: 78 },
    { hour: '14:00', passengers: 7100, crowdIndex: 92 },
    { hour: '16:00', passengers: 8900, crowdIndex: 96 },
    { hour: '18:00', passengers: 6400, crowdIndex: 80 },
    { hour: '20:00', passengers: 4100, crowdIndex: 55 }
  ];

  const agentResponseTimes = [
    { agent: 'FMA', ms: 12 },
    { agent: 'IAA', ms: 15 },
    { agent: 'PNA', ms: 18 },
    { agent: 'NAV', ms: 14 },
    { agent: 'CHAT', ms: 24 },
    { agent: 'GMA', ms: 16 },
    { agent: 'SBA', ms: 20 },
    { agent: 'RMA', ms: 15 },
    { agent: 'PFC', ms: 19 },
    { agent: 'POR', ms: 22 }
  ];

  const recoveryForecast = [
    { time: 'T+0m', delayMinutes: 45, recoveryPct: 0 },
    { time: 'T+15m', delayMinutes: 30, recoveryPct: 35 },
    { time: 'T+30m', delayMinutes: 15, recoveryPct: 70 },
    { time: 'T+45m', delayMinutes: 5, recoveryPct: 92 },
    { time: 'T+60m', delayMinutes: 0, recoveryPct: 100 }
  ];

  return (
    <div className="space-y-6 py-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 glass-panel rounded-3xl p-6 border border-cyan-500/30">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" />
            <h2 className="text-2xl font-extrabold text-white">AI Operational Analytics & Predictive Forecasting</h2>
          </div>
          <p className="text-xs text-gray-400 font-mono mt-0.5">Real-time performance telemetry from all 10 Autonomous AI Agents</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-xs font-mono">
            Passenger Satisfaction: <strong className="text-emerald-400">97.4%</strong>
          </div>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Delay Reason Breakdown Bar Chart */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <h3 className="font-bold text-white text-base">Primary Delay Causes Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={delayReasons}>
                <XAxis dataKey="reason" stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#00f0ff', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#00F0FF" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hourly Passenger Density & Crowd Index Chart (Agent 9) */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base">Concourse Crowd Density (Agent 9 - PFC)</h3>
            <span className="text-[10px] font-mono text-teal-400">Crowd Index %</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyPassengerTraffic}>
                <XAxis dataKey="hour" stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#14b8a6', borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="crowdIndex" stroke="#14B8A6" fill="rgba(20, 184, 166, 0.2)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 10 AI Agents Latency & Predictive Recovery Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 10 AI Agent Response Times */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base">10 AI Agents Response Latency (ms)</h3>
            <span className="text-xs font-mono text-emerald-400">Sub-30ms Guarantee</span>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentResponseTimes}>
                <XAxis dataKey="agent" stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#34c759', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="ms" fill="#34C759" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Predictive Operations Recovery Forecast (Agent 10) */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-base">Predictive Recovery Forecast % (Agent 10 - POR)</h3>
            <span className="text-xs font-mono text-pink-400">AI Schedule Optimizer</span>
          </div>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={recoveryForecast}>
                <XAxis dataKey="time" stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#ec4899', borderRadius: '12px', fontSize: '12px' }} />
                <Line type="monotone" dataKey="recoveryPct" stroke="#EC4899" strokeWidth={3} dot={{ r: 5, fill: '#ec4899' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
