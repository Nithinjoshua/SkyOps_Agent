export type IncidentType =
  | 'Flight Delay'
  | 'Gate Change'
  | 'Flight Cancellation'
  | 'Boarding Delay'
  | 'Security Incident'
  | 'Medical Emergency'
  | 'Emergency Landing'
  | 'Fire Alarm'
  | 'Terminal Closure'
  | 'Runway Closure'
  | 'Other';

export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';
export type Role = 'operator' | 'passenger' | 'admin';
export type DisruptionType = 'rain_delay' | 'gate_change' | 'security_alert' | 'medical' | 'fire';

export interface TurnInstruction {
  id: string;
  stepNumber: number;
  iconType: 'straight' | 'left' | 'right' | 'destination' | 'hazard' | 'elevator';
  text: string;
  distanceMeters: number;
}

export interface NavigationPlan {
  incidentId: string;
  incidentType: IncidentType;
  passengerId: string;
  passengerName: string;
  flightNumber: string;
  startLocation: string;
  destination: string;
  destinationType: 'new_gate' | 'waiting_area' | 'rebooking_counter' | 'evacuation_exit' | 'accessible_lounge';
  estimatedWalkingMinutes: number;
  distanceMeters: number;
  pathPoints: { x: number; y: number }[];
  turnInstructions: TurnInstruction[];
  isAccessibleRoute: boolean;
  operatorAnnouncement?: string;
  hazardAvoided?: string;
  crowdAvoided?: string;
  status: 'Navigating' | 'Rerouted' | 'Destination Reached';
}

export interface Passenger {
  id: string;
  name: string;
  boardingPassId: string;
  flightNumber: string;
  seat: string;
  gate: string;
  terminal: string;
  isWheelchairNeeded: boolean;
  isElderly: boolean;
  currentLocation: string;
  isAffected: boolean;
  class?: string;
  currentStepIndex?: number;
}

export interface AgentTaskLog {
  id: string;
  timestamp: string;
  agentName:
    | 'Incident Analysis Agent'
    | 'Passenger Identification Agent'
    | 'Route Planning Agent'
    | 'Gate Navigation Agent'
    | 'Crowd Management Agent'
    | 'Emergency Navigation Agent'
    | 'Accessibility Navigation Agent'
    | 'Passenger Communication Agent'
    | 'Navigation Monitoring Agent'
    | 'Mission Control Agent';
  agentCode: 'IAA' | 'PIA' | 'RPA' | 'GNA' | 'CMA' | 'ENA' | 'ANA' | 'PCA' | 'NMA' | 'MCA' | 'GMA';
  action: string;
  details: string;
  status: 'info' | 'action' | 'success' | 'alert';
}

export interface IncidentReport {
  id: string;
  flightNumber?: string;
  incidentType: IncidentType;
  gate?: string;
  resolutionTime?: string;
  operatorAnnouncement?: string;
  severity: Severity;
  affectedPassengerCount: number;
  activatedAgentCodes: ('IAA' | 'PIA' | 'RPA' | 'GNA' | 'CMA' | 'ENA' | 'ANA' | 'PCA' | 'NMA' | 'MCA' | 'GMA')[];
  status: 'Active' | 'Resolved';
  timestamp: string;
  rawInput?: string;
  reason?: string;
  affectedFlightNumber?: string;
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  origin: string;
  destination: string;
  originCode: string;
  destinationCode: string;
  gate: string;
  terminal: string;
  status: string;
  delayMinutes?: number;
  previousGate?: string;
  delayedReason?: string;
  estimatedDeparture: string;
  estimatedArrival: string;
  class?: string;
}

export interface Gate {
  id: string;
  code: string;
  terminal: string;
  status: string;
  currentFlightId: string;
  available: boolean;
}

export interface Resource {
  id: string;
  name: string;
  type: 'medical' | 'security' | 'staff' | 'vehicle';
  status: 'available' | 'dispatched' | 'offline';
  location: string;
}

export interface BaggageItem {
  id: string;
  passengerId: string;
  flightNumber: string;
  status: 'in_transit' | 'delayed' | 'delivered';
  location: string;
}

export interface Notification {
  id: string;
  type: 'delay' | 'gate' | 'emergency' | 'baggage' | 'navigation';
  flightNumber?: string;
  targetPassengerId?: string;
  incidentId?: string;
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  read: boolean;
  version: number;
  timestamp: string;
  newGate?: string;
  walkingTimeMinutes?: number;
  suggestedAction?: string;
}

export interface POI {
  id: string;
  name: string;
  category: 'gate' | 'security' | 'restroom' | 'medical' | 'exit' | 'lounge' | 'counter' | 'coffee' | 'charging';
  terminal: string;
  floor: number;
  x: number;
  y: number;
  description: string;
  walkMinutes?: number;
}
