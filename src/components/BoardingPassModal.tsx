import React from 'react';
import { useApp } from '../context/AppContext';
import { X, QrCode, Plane, Download, CheckCircle, WifiOff, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const BoardingPassModal: React.FC = () => {
  const { isBoardingPassOpen, setIsBoardingPassOpen, currentPassenger, flights } = useApp();

  if (!isBoardingPassOpen) return null;

  const flight = flights.find(f => f.flightNumber === currentPassenger.flightNumber) || flights[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="w-full max-w-md glass-panel rounded-3xl border border-cyan-500/40 overflow-hidden shadow-2xl shadow-cyan-500/20 bg-slate-950"
        >
          {/* Top Pass Branding */}
          <div className="p-4 bg-gradient-to-r from-cyan-600 to-blue-700 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plane className="w-5 h-5 transform -rotate-45" />
              <span className="font-extrabold text-base tracking-wider">{flight.airline}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] uppercase font-mono bg-white/20 rounded font-semibold">
                {currentPassenger.class} CLASS
              </span>
              <button onClick={() => setIsBoardingPassOpen(false)} className="p-1 text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Boarding Pass Core Info */}
          <div className="p-6 space-y-6">
            
            {/* Origin -> Destination Flight Code */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-3xl font-extrabold text-white font-mono">{flight.originCode}</span>
                <p className="text-xs text-gray-400">{flight.origin}</p>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xs font-mono text-cyan-400">{flight.flightNumber}</span>
                <Plane className="w-5 h-5 text-cyan-400 my-1 transform rotate-90" />
                <span className="text-[10px] text-emerald-400 font-semibold">{flight.status}</span>
              </div>
              <div className="text-right">
                <span className="text-3xl font-extrabold text-white font-mono">{flight.destinationCode}</span>
                <p className="text-xs text-gray-400">{flight.destination}</p>
              </div>
            </div>

            {/* Grid Attributes */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[10px] uppercase text-gray-400 block font-mono">Gate</span>
                <span className="text-xl font-extrabold text-cyan-400 font-mono">{flight.gate}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[10px] uppercase text-gray-400 block font-mono">Seat</span>
                <span className="text-xl font-extrabold text-white font-mono">{currentPassenger.seat}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-white/5">
                <span className="text-[10px] uppercase text-gray-400 block font-mono">Terminal</span>
                <span className="text-xl font-extrabold text-white font-mono">{flight.terminal}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-gray-400 block">Passenger Name</span>
                <span className="text-white font-bold text-sm">{currentPassenger.name}</span>
              </div>
              <div className="text-right">
                <span className="text-gray-400 block">Boarding Time</span>
                <span className="text-cyan-300 font-bold text-sm">{flight.estimatedDeparture}</span>
              </div>
            </div>

            {/* Simulated QR Code Canvas Block */}
            <div className="p-4 rounded-2xl bg-white flex flex-col items-center justify-center gap-2 shadow-inner">
              <div className="w-48 h-48 bg-slate-950 p-2 rounded-xl flex items-center justify-center">
                {/* SVG Mock QR Code Pattern */}
                <svg className="w-full h-full text-cyan-400" viewBox="0 0 100 100" fill="currentColor">
                  <rect x="10" y="10" width="25" height="25" fill="#00f0ff" />
                  <rect x="15" y="15" width="15" height="15" fill="#0b0f19" />
                  <rect x="65" y="10" width="25" height="25" fill="#00f0ff" />
                  <rect x="70" y="15" width="15" height="15" fill="#0b0f19" />
                  <rect x="10" y="65" width="25" height="25" fill="#00f0ff" />
                  <rect x="15" y="70" width="15" height="15" fill="#0b0f19" />
                  <rect x="45" y="10" width="10" height="20" fill="#00f0ff" />
                  <rect x="40" y="40" width="20" height="20" fill="#00f0ff" />
                  <rect x="70" y="45" width="20" height="10" fill="#00f0ff" />
                  <rect x="45" y="70" width="15" height="15" fill="#00f0ff" />
                  <rect x="70" y="70" width="15" height="15" fill="#00f0ff" />
                </svg>
              </div>
              <span className="font-mono text-slate-900 text-xs font-bold">{currentPassenger.boardingPassId}</span>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-400 font-mono pt-2">
              <span className="flex items-center gap-1 text-emerald-400">
                <WifiOff className="w-3.5 h-3.5" /> Offline Pass Saved
              </span>
              <button onClick={() => alert('Boarding pass saved to Apple Wallet / Google Wallet!')} className="flex items-center gap-1 text-cyan-400 hover:underline font-sans font-semibold">
                <Download className="w-3.5 h-3.5" /> Save to Wallet
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
