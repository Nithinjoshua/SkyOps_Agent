import type { AgentTaskLog, IncidentReport, NavigationPlan, Notification, Passenger } from '../types';
import { AgentEngine } from '../agents/AgentEngine';

export interface MissionControlResponse {
  incident: IncidentReport;
  affectedPassengers: Passenger[];
  navPlan: NavigationPlan;
  agentLogs: AgentTaskLog[];
  notifications: Notification[];
  workflowStatus: string;
  statusMessage: string;
}

const fallbackResponse = (
  input: string,
  passengers: Passenger[]
): MissionControlResponse => {
  const result = AgentEngine.processAirportIncident(input, passengers);
  return {
    incident: result.incident,
    affectedPassengers: result.affectedPassengers,
    navPlan: result.navPlan,
    agentLogs: result.agentLogs,
    notifications: [
      {
        id: `n-${Date.now()}-1`,
        type: 'navigation',
        flightNumber: result.incident.affectedFlightNumber,
        title: 'AI Mission Control Active',
        message: `Personalized navigation has been generated for ${result.navPlan.passengerName}.`,
        severity: 'high',
        read: false,
        version: 1,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ],
    workflowStatus: 'Passenger Navigation Ready...',
    statusMessage: 'AI Mission Control Activated...'
  };
};

export const analyzeIncidentWithMissionControl = async (
  input: string,
  passengers: Passenger[]
): Promise<MissionControlResponse> => {
  try {
    const response = await fetch('/api/incident/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ incidentText: input })
    });

    if (!response.ok) {
      throw new Error(`Mission control returned ${response.status}`);
    }

    const data = await response.json() as Partial<MissionControlResponse>;

    return {
      incident: data.incident as IncidentReport,
      affectedPassengers: data.affectedPassengers as Passenger[],
      navPlan: data.navPlan as NavigationPlan,
      agentLogs: data.agentLogs as AgentTaskLog[],
      notifications: data.notifications as Notification[],
      workflowStatus: data.workflowStatus || 'Passenger Navigation Ready...',
      statusMessage: data.statusMessage || 'AI Mission Control Activated...'
    };
  } catch {
    return fallbackResponse(input, passengers);
  }
};
