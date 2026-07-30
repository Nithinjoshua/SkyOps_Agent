import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Plane, MapPin, Clock, AlertTriangle, Coffee, BatteryCharging, HeartPulse, Sparkles, Navigation, Luggage, QrCode, Bot, Shield, CheckCircle2, ChevronRight } from 'lucide-react';
import { InteractiveAirportMap } from '../components/InteractiveAirportMap';
import { PassengerTimeline } from '../components/PassengerTimeline';
import { motion } from 'framer-motion';

export const PassengerDashboard: React.FC = () => {
  const { currentPassenger, flights, notifications, pois, setIsAIChatOpen, setIsBoardingPassOpen, setActiveNavTab } = useApp();

  const flight = flights.find(f => f.flightNumber === currentPassenger.flightNumber) || flights[0];

  // Countdown timer simulation
  const [timeLeft, setTimeLeft] = useState({ minutes: 34, seconds: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { minutes: prev.minutes - 1, seconds: 59 };
        return { minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flightNotifications = notifications.filter(n => n.flightNumber === flight.flightNumber || !n.flightNumber);

  return (
    <div className="space-y-6 py-4">
      
      {/* Top Banner: Passenger Greeting & Live Flight Status */}
      <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30">
            <Plane className="w-7 h-7 transform -rotate-45" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white">Welcome, {currentPassenger.name}</h2>
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-cyan-500/20 text-cyan-300 rounded-full border border-cyan-500/30">
                {currentPassenger.class}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-1">
              Boarding Pass: <strong className="text-white">{currentPassenger.boardingPassId}</strong> | Seat: <strong className="text-cyan-400">{currentPassenger.seat}</strong>
            </p>
          </div>
        </div>

        {/* Boarding Countdown Widget */}
        <div className="flex items-center gap-4 bg-slate-900/90 p-4 rounded-2xl border border-white/10 w-full md:w-auto justify-between md:justify-end">
          <div>
            <span className="text-[10px] text-gray-400 font-mono uppercase block">Boarding Countdown</span>
            <span className="text-2xl font-extrabold text-cyan-400 font-mono">
              {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
          <button
            onClick={() => setIsBoardingPassOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all flex items-center gap-1.5 shadow-md shadow-cyan-500/20"
          >
            <QrCode className="w-4 h-4" /> Digital Pass
          </button>
        </div>
      </div>

      {/* Flight Main Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Flight Details & Delay Info */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs text-gray-400 font-mono uppercase">{flight.airline}</span>
              <h3 className="text-2xl font-extrabold text-white font-mono">{flight.flightNumber}</h3>
            </div>
            <div className="text-right">
              <span className={`px-3 py-1 rounded-full text-xs font-mono font-extrabold border ${
                flight.status === 'Delayed' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 animate-pulse' :
                flight.status === 'On Time' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                'bg-blue-500/20 text-blue-300 border-blue-500/40'
              }`}>
                {flight.status} {flight.delayMinutes ? `(+${flight.delayMinutes}m)` : ''}
              </span>
              <p className="text-[10px] text-gray-400 font-mono mt-1">{flight.weatherCondition || 'Weather Fair'}</p>
            </div>
          </div>

          {/* Route Info */}
          <div className="flex items-center justify-between text-center">
            <div className="text-left">
              <span className="text-3xl font-extrabold text-white font-mono">{flight.originCode}</span>
              <p className="text-xs text-gray-400">{flight.origin}</p>
              <span className="text-xs text-gray-500 font-mono">{flight.scheduledDeparture}</span>
            </div>

            <div className="flex-1 px-4 flex flex-col items-center">
              <span className="text-[11px] font-mono text-cyan-400 mb-1">{flight.aircraftType}</span>
              <div className="w-full relative flex items-center justify-center">
                <div className="w-full h-0.5 bg-slate-800" />
                <Plane className="w-5 h-5 text-cyan-400 absolute transform rotate-90" />
              </div>
              <span className="text-[10px] text-gray-400 font-mono mt-1">Direct Flight</span>
            </div>

            <div className="text-right">
              <span className="text-3xl font-extrabold text-white font-mono">{flight.destinationCode}</span>
              <p className="text-xs text-gray-400">{flight.destination}</p>
              <span className="text-xs text-gray-500 font-mono">{flight.scheduledArrival}</span>
            </div>
          </div>

          {/* Key Terminal & Gate Attributes */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-white/5">
              <span className="text-[10px] text-gray-400 uppercase font-mono block">Terminal</span>
              <span className="text-lg font-bold text-white font-mono">{flight.terminal}</span>
            </div>
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30">
              <span className="text-[10px] text-cyan-300 uppercase font-mono block">Current Gate</span>
              <span className="text-lg font-bold text-cyan-300 font-mono">{flight.gate}</span>
              {flight.previousGate && (
                <span className="text-[9px] text-amber-400 block">Changed from {flight.previousGate}</span>
              )}
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-white/5">
              <span className="text-[10px] text-gray-400 uppercase font-mono block">Revised Departure</span>
              <span className="text-lg font-bold text-amber-300 font-mono">{flight.estimatedDeparture}</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-white/5">
              <span className="text-[10px] text-gray-400 uppercase font-mono block">Baggage Belt</span>
              <span className="text-lg font-bold text-white font-mono">{flight.baggageCarousel}</span>
            </div>
          </div>

          {/* Disruption Reason Card if Delayed */}
          {flight.status === 'Delayed' && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-1">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <AlertTriangle className="w-4 h-4" /> Disruption Notice (Autonomous AI Notification)
              </div>
              <p>
                Reason: <strong>{flight.delayedReason}</strong>. Gate reassigned to <strong>{flight.gate}</strong>. All baggage automatically transferred to Carousel <strong>{flight.baggageCarousel}</strong>.
              </p>
            </div>
          )}
        </div>

        {/* Live Notifications Card & Quick Actions */}
        <div className="glass-panel rounded-3xl p-6 border border-white/10 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
              <h4 className="font-bold text-white text-sm">Live Passenger Alerts</h4>
              <span className="text-[10px] font-mono text-cyan-400">{flightNotifications.length} Messages</span>
            </div>

            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {flightNotifications.map(n => (
                <div key={n.id} className="p-3 rounded-2xl bg-slate-900/80 border border-white/5 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-300">{n.title}</span>
                    <span className="text-[10px] text-gray-400 font-mono">{n.timestamp}</span>
                  </div>
                  <p className="text-gray-300 text-[11px] leading-relaxed">{n.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Assistant Callout */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-cyan-400" /> Need Help?
              </span>
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <p className="text-[11px] text-gray-300">
              Ask AI about gate directions, weather, meal vouchers, or wheelchair assistance.
            </p>
            <button
              onClick={() => setIsAIChatOpen(true)}
              className="w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all shadow-md shadow-cyan-500/20"
            >
              Launch AI Assistant
            </button>
          </div>
        </div>

      </div>

      {/* Interactive Airport Map Section */}
      <InteractiveAirportMap />

      {/* Nearby Facilities & POIs */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h3 className="font-bold text-white text-base">Nearby Airport Facilities (Near Gate {flight.gate})</h3>
            <p className="text-xs text-gray-400 font-mono">Suggested while waiting for flight boarding</p>
          </div>
          <button onClick={() => setActiveNavTab('map')} className="text-xs text-cyan-400 hover:underline flex items-center gap-1 font-mono">
            View All POIs <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {pois.slice(2, 6).map(poi => (
            <div key={poi.id} className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-cyan-500/30 transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {poi.category === 'coffee' ? <Coffee className="w-4 h-4" /> :
                   poi.category === 'charging' ? <BatteryCharging className="w-4 h-4" /> :
                   poi.category === 'medical' ? <HeartPulse className="w-4 h-4" /> :
                   <Navigation className="w-4 h-4" />}
                </span>
                <span className="text-[10px] font-mono text-cyan-400">{poi.walkMinutes} min walk</span>
              </div>
              <h4 className="font-bold text-xs text-white">{poi.name}</h4>
              <p className="text-[10px] text-gray-400 line-clamp-2">{poi.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Animated 10-Stage Passenger Journey Timeline */}
      <PassengerTimeline />

    </div>
  );
};
