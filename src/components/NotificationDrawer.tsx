import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Bell, CheckCheck, Clock, MapPin, Coffee, AlertCircle, AlertTriangle, Luggage, Navigation, Shield, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const NotificationDrawer: React.FC = () => {
  const { isNotifDrawerOpen, setIsNotifDrawerOpen, notifications, markNotificationAsRead, markAllNotificationsAsRead, currentRole, currentPassenger, setActiveNavTab } = useApp();
  const [filter, setFilter] = useState<'all' | 'delay' | 'gate' | 'emergency' | 'baggage'>('all');

  if (!isNotifDrawerOpen) return null;

  // PASSENGER TARGETING DEDUPLICATION FILTER:
  // If passenger role is active, show ONLY notifications targeted to their booked flight!
  const relevantNotifications = currentRole === 'passenger'
    ? notifications.filter(n => n.flightNumber === currentPassenger.flightNumber || n.targetPassengerId === currentPassenger.id)
    : notifications;

  const filteredNotifications = filter === 'all'
    ? relevantNotifications
    : relevantNotifications.filter(n => n.type === filter);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md h-full glass-panel border-l border-cyan-500/30 flex flex-col bg-slate-950/90 shadow-2xl"
        >
          {/* Drawer Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/80">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Real-Time Alerts</h3>
                <p className="text-[11px] text-gray-400 font-mono">
                  {currentRole === 'passenger' ? `Targeted to ${currentPassenger.name} (${currentPassenger.flightNumber})` : 'System Operations View'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={markAllNotificationsAsRead}
                className="p-1.5 rounded-lg text-gray-400 hover:text-cyan-400 hover:bg-white/5 text-xs flex items-center gap-1"
                title="Mark all as read"
              >
                <CheckCheck className="w-4 h-4" />
              </button>
              <button onClick={() => setIsNotifDrawerOpen(false)} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="p-3 border-b border-white/5 flex items-center gap-1.5 overflow-x-auto bg-slate-900/40">
            {[
              { id: 'all', label: 'All' },
              { id: 'delay', label: 'Delays' },
              { id: 'gate', label: 'Gate' },
              { id: 'baggage', label: 'Baggage' },
              { id: 'emergency', label: 'Emergency' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  filter === tab.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                    : 'text-gray-400 hover:text-white bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-sm">
                No active notifications for {currentRole === 'passenger' ? currentPassenger.flightNumber : 'this category'}.
              </div>
            ) : (
              filteredNotifications.map(notif => {
                const getSeverityColor = () => {
                  switch (notif.severity) {
                    case 'critical': return 'border-red-500/40 bg-red-500/10 text-red-300';
                    case 'high': return 'border-amber-500/40 bg-amber-500/10 text-amber-300';
                    case 'medium': return 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300';
                    default: return 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300';
                  }
                };

                return (
                  <motion.div
                    key={notif.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={() => markNotificationAsRead(notif.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${getSeverityColor()} ${
                      !notif.read ? 'ring-1 ring-cyan-400/50 shadow-md' : 'opacity-90'
                    }`}
                  >
                    {!notif.read && (
                      <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    )}

                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-black/40 border border-white/10">
                          {notif.flightNumber}
                        </span>
                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                          {notif.incidentId || 'INC-2026-000458'}
                        </span>
                        {notif.version > 1 && (
                          <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            v{notif.version} Updated
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {notif.timestamp}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-white mb-1">{notif.title}</h4>
                    <p className="text-xs text-gray-300 mb-3 leading-relaxed">{notif.message}</p>

                    {/* Additional Metadata Card Info */}
                    {notif.suggestedAction && (
                      <div className="mt-2 p-2.5 rounded-xl bg-black/30 border border-white/5 text-xs text-cyan-200 flex items-start gap-2">
                        <Coffee className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-cyan-300 block">Suggested Facility:</span>
                          {notif.suggestedAction}
                        </div>
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono">
                      {notif.newGate && (
                        <span className="text-cyan-400 font-semibold flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> Gate {notif.newGate}
                        </span>
                      )}
                      {notif.walkingTimeMinutes && (
                        <span className="text-gray-400 flex items-center gap-1">
                          <Navigation className="w-3 h-3 text-cyan-400" /> {notif.walkingTimeMinutes} min walk
                        </span>
                      )}
                      <button
                        onClick={() => {
                          setIsNotifDrawerOpen(false);
                          setActiveNavTab('map');
                        }}
                        className="text-cyan-400 hover:underline ml-auto font-sans font-semibold"
                      >
                        Navigate →
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          <div className="p-3 border-t border-white/10 bg-slate-950 text-center text-xs text-gray-400 font-mono flex items-center justify-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" /> Deduplicated & Version-Controlled Alerts
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
