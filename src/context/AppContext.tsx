import React, { createContext, useContext, useMemo, useState } from 'react';
import type { BaggageItem, Flight, Gate, IncidentReport, AgentTaskLog, NavigationPlan, Notification, Passenger, POI, Resource, Role, DisruptionType } from '../types';
import { mockPassengers, mockPOIs, initialIncident, initialNavPlan, initialAgentLogs } from '../data/mockData';
import { analyzeIncidentWithMissionControl, type MissionControlResponse } from '../services/missionControlService';
import { AgentEngine } from '../agents/AgentEngine';

interface AppContextType {
  passengers: Passenger[];
  selectedPassenger: Passenger;
  setSelectedPassenger: (p: Passenger) => void;
  currentPassenger: Passenger;
  activeIncident: IncidentReport | null;
  activeNavPlan: NavigationPlan | null;
  agentLogs: AgentTaskLog[];
  pois: POI[];
  flights: Flight[];
  gates: Gate[];
  baggageItems: BaggageItem[];
  resources: Resource[];
  notifications: Notification[];
  incidents: IncidentReport[];
  currentRole: Role;
  setCurrentRole: (role: Role) => void;
  isAIChatOpen: boolean;
  setIsAIChatOpen: (open: boolean) => void;
  isBoardingPassOpen: boolean;
  setIsBoardingPassOpen: (open: boolean) => void;
  isNotifDrawerOpen: boolean;
  setIsNotifDrawerOpen: (open: boolean) => void;
  isDisruptionModalOpen: boolean;
  setIsDisruptionModalOpen: (open: boolean) => void;
  emergencyMode: boolean;
  emergencyType: string;
  processIncidentInput: (input: string) => Promise<MissionControlResponse>;
  recalculateRoute: () => void;
  resolveIncident: () => void;
  triggerDisruptionScenario: (type: DisruptionType, flightId?: string) => void;
  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: () => void;
  activeTab: 'home' | 'console' | 'navigation' | 'agents' | 'map';
  setActiveTab: (tab: 'home' | 'console' | 'navigation' | 'agents' | 'map') => void;
  setActiveNavTab: (tab: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [passengers, setPassengers] = useState<Passenger[]>(mockPassengers);
  const [selectedPassenger, setSelectedPassenger] = useState<Passenger>(mockPassengers[0]);
  const [activeIncident, setActiveIncident] = useState<IncidentReport | null>(initialIncident);
  const [activeNavPlan, setActiveNavPlan] = useState<NavigationPlan | null>(initialNavPlan);
  const [agentLogs, setAgentLogs] = useState<AgentTaskLog[]>(initialAgentLogs);
  const [pois] = useState<POI[]>(mockPOIs);
  const [flights] = useState<Flight[]>([
    { id: 'fl-ai302', flightNumber: 'AI302', airline: 'SkyAir', origin: 'London', destination: 'New York', originCode: 'LHR', destinationCode: 'JFK', gate: 'B12', terminal: 'T3', status: 'Boarding', delayMinutes: 45, previousGate: 'B4', delayedReason: 'Heavy rain', estimatedDeparture: '17:30', estimatedArrival: '20:10', class: 'Business' },
    { id: 'fl-ek421', flightNumber: 'EK421', airline: 'SkyAir', origin: 'Dubai', destination: 'London', originCode: 'DXB', destinationCode: 'LHR', gate: 'C8', terminal: 'T3', status: 'Delayed', delayMinutes: 35, previousGate: 'C6', delayedReason: 'Gate reassignment', estimatedDeparture: '18:05', estimatedArrival: '21:45', class: 'Economy' },
    { id: 'fl-ba210', flightNumber: 'BA210', airline: 'AeroLink', origin: 'Manchester', destination: 'Heathrow', originCode: 'MAN', destinationCode: 'LHR', gate: 'B6', terminal: 'T3', status: 'Cancelled', estimatedDeparture: '18:20', estimatedArrival: '20:40', class: 'Economy' }
  ]);
  const [gates] = useState<Gate[]>([
    { id: 'g-b12', code: 'B12', terminal: 'T3', status: 'boarding', currentFlightId: 'fl-ai302', available: true },
    { id: 'g-c8', code: 'C8', terminal: 'T3', status: 'delayed', currentFlightId: 'fl-ek421', available: true },
    { id: 'g-a12', code: 'A12', terminal: 'T3', status: 'ready', currentFlightId: '', available: true }
  ]);
  const [baggageItems] = useState<BaggageItem[]>([
    { id: 'bag-1', passengerId: 'p-1', flightNumber: 'AI302', status: 'in_transit', location: 'Baggage Belt 2' },
    { id: 'bag-2', passengerId: 'p-2', flightNumber: 'EK421', status: 'delayed', location: 'Sorting Hub' }
  ]);
  const [resources] = useState<Resource[]>([
    { id: 'res-1', name: 'Medical Team 2', type: 'medical', status: 'available', location: 'Terminal 3' },
    { id: 'res-2', name: 'Security Unit 4', type: 'security', status: 'dispatched', location: 'Concourse B' }
  ]);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 'n-1', type: 'gate', flightNumber: 'AI302', title: 'Gate Updated', message: 'Please proceed to Gate B12', severity: 'high', read: false, version: 1, timestamp: '16:14' },
    { id: 'n-2', type: 'navigation', flightNumber: 'AI302', title: 'Follow Navigation', message: 'Indoor route recalculated for your safety', severity: 'medium', read: false, version: 2, timestamp: '16:16' }
  ]);
  const [incidents] = useState<IncidentReport[]>([initialIncident]);
  const [currentRole, setCurrentRole] = useState<Role>('operator');
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isBoardingPassOpen, setIsBoardingPassOpen] = useState(false);
  const [isNotifDrawerOpen, setIsNotifDrawerOpen] = useState(false);
  const [isDisruptionModalOpen, setIsDisruptionModalOpen] = useState(false);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [emergencyType, setEmergencyType] = useState('No active emergency');
  const [activeTab, setActiveTab] = useState<'home' | 'console' | 'navigation' | 'agents' | 'map'>('home');

  const currentPassenger = useMemo(() => selectedPassenger, [selectedPassenger]);

  const processIncidentInput = async (input: string): Promise<MissionControlResponse> => {
    const result = await analyzeIncidentWithMissionControl(input, passengers);

    setActiveIncident(result.incident);
    setPassengers(result.affectedPassengers);
    setActiveNavPlan(result.navPlan);
    setAgentLogs(result.agentLogs);
    setNotifications(prev => {
      const deduped = [...result.notifications, ...prev];
      return deduped.filter((notification, index, array) => array.findIndex(candidate => candidate.id === notification.id || (candidate.title === notification.title && candidate.message === notification.message)) === index);
    });

    const primary = result.affectedPassengers.find((p: Passenger) => p.isAffected) || result.affectedPassengers[0];
    setSelectedPassenger(primary);
    setActiveTab('navigation');

    return result;
  };

  const recalculateRoute = () => {
    if (!activeNavPlan) return;
    const reroutedPlan = AgentEngine.recalculateOnWrongTurn(activeNavPlan);
    setActiveNavPlan(reroutedPlan);
  };

  const resolveIncident = () => {
    if (activeIncident) {
      setActiveIncident(prev => prev ? { ...prev, status: 'Resolved' } : null);
    }
    if (activeNavPlan) {
      setActiveNavPlan(prev => prev ? { ...prev, status: 'Destination Reached' } : null);
    }
  };

  const triggerDisruptionScenario = (type: DisruptionType, flightId?: string) => {
    const selectedFlight = flights.find(f => f.id === flightId) || flights[0];
    setEmergencyMode(type === 'medical' || type === 'fire' || type === 'security_alert');
    setEmergencyType(type === 'rain_delay' ? 'Weather Delay' : type === 'gate_change' ? 'Gate Change' : type === 'security_alert' ? 'Security Alert' : type === 'medical' ? 'Medical Emergency' : 'Fire Alarm');
    setNotifications(prev => [
      {
        id: `n-${Date.now()}`,
        type: type === 'gate_change' ? 'gate' : type === 'security_alert' || type === 'medical' || type === 'fire' ? 'emergency' : 'delay',
        flightNumber: selectedFlight.flightNumber,
        title: type === 'gate_change' ? 'Gate Reassignment' : 'Disruption Alert',
        message: `${selectedFlight.flightNumber} navigation has been updated for the current disruption.`,
        severity: 'high',
        read: false,
        version: 1,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      },
      ...prev
    ]);
    setActiveTab('navigation');
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(n => n.id === notificationId ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const setActiveNavTab = (tab: string) => {
    if (tab === 'dashboard' || tab === 'flights' || tab === 'alerts') {
      setActiveTab('console');
      return;
    }
    if (tab === 'map') {
      setActiveTab('map');
      return;
    }
    setActiveTab((tab as 'home' | 'console' | 'navigation' | 'agents' | 'map') || 'console');
  };

  return (
    <AppContext.Provider value={{
      passengers,
      selectedPassenger,
      setSelectedPassenger,
      currentPassenger,
      activeIncident,
      activeNavPlan,
      agentLogs,
      pois,
      flights,
      gates,
      baggageItems,
      resources,
      notifications,
      incidents,
      currentRole,
      setCurrentRole,
      isAIChatOpen,
      setIsAIChatOpen,
      isBoardingPassOpen,
      setIsBoardingPassOpen,
      isNotifDrawerOpen,
      setIsNotifDrawerOpen,
      isDisruptionModalOpen,
      setIsDisruptionModalOpen,
      emergencyMode,
      emergencyType,
      processIncidentInput,
      recalculateRoute,
      resolveIncident,
      triggerDisruptionScenario,
      markNotificationAsRead,
      markAllNotificationsAsRead,
      activeTab,
      setActiveTab,
      setActiveNavTab
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
