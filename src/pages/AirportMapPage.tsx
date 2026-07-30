import React from 'react';
import { InteractiveAirportMap } from '../components/InteractiveAirportMap';
import { useApp } from '../context/AppContext';
import { Navigation, Coffee, Shield, HeartPulse, BatteryCharging, Luggage, MapPin } from 'lucide-react';

export const AirportMapPage: React.FC = () => {
  const { pois } = useApp();

  return (
    <div className="space-y-6 py-4">
      {/* Fullscreen Interactive Indoor Navigation Component */}
      <InteractiveAirportMap />

      {/* Directory of POIs */}
      <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
        <h3 className="text-lg font-bold text-white">Full Terminal 3 Facility Directory</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pois.map(poi => (
            <div key={poi.id} className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mt-0.5 shrink-0">
                {poi.category === 'coffee' ? <Coffee className="w-4 h-4" /> :
                 poi.category === 'security' ? <Shield className="w-4 h-4" /> :
                 poi.category === 'medical' ? <HeartPulse className="w-4 h-4" /> :
                 poi.category === 'charging' ? <BatteryCharging className="w-4 h-4" /> :
                 poi.category === 'baggage' ? <Luggage className="w-4 h-4" /> :
                 <MapPin className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-xs text-white">{poi.name}</h4>
                  <span className="text-[10px] font-mono text-cyan-400">{poi.walkMinutes} min walk</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{poi.description}</p>
                <div className="flex items-center gap-2 mt-2 text-[10px] font-mono text-gray-500">
                  <span>Terminal {poi.terminal}</span>
                  <span>•</span>
                  <span>Floor {poi.floor}</span>
                  {poi.rating && (
                    <>
                      <span>•</span>
                      <span className="text-amber-400 font-bold">★ {poi.rating}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
