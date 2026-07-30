import type { Passenger, POI, IncidentReport, AgentTaskLog, NavigationPlan } from '../types';

export const mockPassengers: Passenger[] = [
  {
    id: 'p-1',
    name: 'Sarah Jenkins',
    boardingPassId: 'BP-AI302-14A',
    flightNumber: 'AI302',
    seat: '14A',
    gate: 'B12',
    terminal: 'T3',
    isWheelchairNeeded: false,
    isElderly: false,
    currentLocation: 'Security Checkpoint B',
    isAffected: true
  },
  {
    id: 'p-2',
    name: 'Carlos Mendez (Special Assist)',
    boardingPassId: 'BP-EK421-22C',
    flightNumber: 'EK421',
    seat: '22C',
    gate: 'C8',
    terminal: 'T3',
    isWheelchairNeeded: true,
    isElderly: true,
    currentLocation: 'Terminal 3 Main Atrium',
    isAffected: true
  },
  {
    id: 'p-3',
    name: 'Priya Sharma (Cancelled Flight)',
    boardingPassId: 'BP-BA210-02F',
    flightNumber: 'BA210',
    seat: '02F',
    gate: 'B6',
    terminal: 'T3',
    isWheelchairNeeded: false,
    isElderly: false,
    currentLocation: 'Gate B6 Waiting Area',
    isAffected: true
  },
  {
    id: 'p-4',
    name: 'David Miller (Unaffected)',
    boardingPassId: 'BP-DL890-08B',
    flightNumber: 'DL890',
    seat: '08B',
    gate: 'A12',
    terminal: 'T3',
    isWheelchairNeeded: false,
    isElderly: false,
    currentLocation: 'Gate A12',
    isAffected: false
  }
];

export const mockPOIs: POI[] = [
  { id: 'poi-b12', name: 'Gate B12', category: 'gate', terminal: 'T3', floor: 1, x: 78, y: 35, description: 'Boarding Gate B12' },
  { id: 'poi-b4', name: 'Gate B4', category: 'gate', terminal: 'T3', floor: 1, x: 62, y: 30, description: 'Boarding Gate B4' },
  { id: 'poi-c8', name: 'Gate C8', category: 'gate', terminal: 'T3', floor: 1, x: 88, y: 65, description: 'Boarding Gate C8' },
  { id: 'poi-sec', name: 'Security Checkpoint B', category: 'security', terminal: 'T3', floor: 1, x: 25, y: 50, description: 'Fast Track Security B' },
  { id: 'poi-rebook', name: 'Rebooking Counter Desk B', category: 'counter', terminal: 'T3', floor: 1, x: 40, y: 70, description: 'Airline Customer Service & Rebooking' },
  { id: 'poi-exit', name: 'Emergency Evacuation Exit 4', category: 'exit', terminal: 'T3', floor: 1, x: 10, y: 20, description: 'Primary Safe Evacuation Exit' },
  { id: 'poi-lounge', name: 'Accessible SkyLounge', category: 'lounge', terminal: 'T3', floor: 1, x: 50, y: 25, description: 'Quiet Waiting Area & Lounge' }
];

export const initialIncident: IncidentReport = {
  id: 'INC-NAV-001',
  rawInput: 'Flight AI302 delayed by 45 minutes because of heavy rain.',
  incidentType: 'Flight Delay',
  reason: 'Heavy Rain & Low Visibility',
  severity: 'Medium',
  affectedFlightNumber: 'AI302',
  affectedPassengerCount: 284,
  activatedAgentCodes: ['IAA', 'PIA', 'MCA', 'RPA', 'GNA', 'CMA', 'ANA', 'PCA', 'NMA'],
  status: 'Active',
  timestamp: '16:12'
};

export const initialNavPlan: NavigationPlan = {
  incidentId: 'INC-NAV-001',
  incidentType: 'Flight Delay',
  passengerId: 'p-1',
  passengerName: 'Sarah Jenkins',
  flightNumber: 'AI302',
  startLocation: 'Security Checkpoint B',
  destination: 'Gate B12',
  destinationType: 'new_gate',
  estimatedWalkingMinutes: 4,
  distanceMeters: 320,
  isAccessibleRoute: false,
  status: 'Navigating',
  pathPoints: [
    { x: 25, y: 50 },
    { x: 45, y: 50 },
    { x: 62, y: 35 },
    { x: 78, y: 35 }
  ],
  turnInstructions: [
    { id: 'st-1', stepNumber: 1, iconType: 'straight', text: 'Walk straight past Fast Track Security B', distanceMeters: 100 },
    { id: 'st-2', stepNumber: 2, iconType: 'right', text: 'Turn right at SkyLounge Concourse', distanceMeters: 120 },
    { id: 'st-3', stepNumber: 3, iconType: 'straight', text: 'Bypass crowded Concourse B hallway', distanceMeters: 60 },
    { id: 'st-4', stepNumber: 4, iconType: 'destination', text: 'Arrive safely at Boarding Gate B12', distanceMeters: 40 }
  ]
};

export const initialAgentLogs: AgentTaskLog[] = [
  { id: 'al-1', timestamp: '16:12:01', agentName: 'Incident Analysis Agent', agentCode: 'IAA', action: 'INCIDENT_PARSED', details: 'Parsed input: Flight AI302 delayed 45m due to heavy rain. Severity: Medium.', status: 'info' },
  { id: 'al-2', timestamp: '16:12:02', agentName: 'Passenger Identification Agent', agentCode: 'PIA', action: 'PASSENGERS_FILTERED', details: 'Identified 284 affected passengers on AI302. Unaffected flights ignored.', status: 'action' },
  { id: 'al-3', timestamp: '16:12:03', agentName: 'Mission Control Agent', agentCode: 'MCA', action: 'MISSION_INITIALIZED', details: 'Orchestrating Agents 3-10 for live indoor passenger guidance.', status: 'info' },
  { id: 'al-4', timestamp: '16:12:04', agentName: 'Route Planning Agent', agentCode: 'RPA', action: 'OPTIMAL_PATH_GENERATED', details: 'Calculated 320m shortest walking route avoiding concourse congestion.', status: 'action' },
  { id: 'al-5', timestamp: '16:12:05', agentName: 'Gate Navigation Agent', agentCode: 'GMA', action: 'GATE_DESTINATION_SET', details: 'Target set to Gate B12. Auto-rerouting enabled if gate updates.', status: 'info' },
  { id: 'al-6', timestamp: '16:12:06', agentName: 'Crowd Management Agent', agentCode: 'CMA', action: 'CONGESTION_AVOIDED', details: 'Detected 20% density spike at Concourse B. Diverted route through Bypass C.', status: 'action' },
  { id: 'al-7', timestamp: '16:12:07', agentName: 'Accessibility Navigation Agent', agentCode: 'ANA', action: 'STEP_FREE_CHECKED', details: 'Confirmed step-free elevator route available for special assist passengers.', status: 'info' },
  { id: 'al-8', timestamp: '16:12:08', agentName: 'Passenger Communication Agent', agentCode: 'PCA', action: 'LIVE_NAV_DISPATCHED', details: 'Pushed turn-by-turn guidance to Sarah Jenkins & affected passengers.', status: 'success' },
  { id: 'al-9', timestamp: '16:12:09', agentName: 'Navigation Monitoring Agent', agentCode: 'NMA', action: 'MOVEMENT_TRACKED', details: 'Tracking passenger live coordinates. Dynamic recalculation active.', status: 'info' }
];
