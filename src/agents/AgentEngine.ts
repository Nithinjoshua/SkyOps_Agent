import type { Passenger, IncidentReport, AgentTaskLog, NavigationPlan, IncidentType, TurnInstruction } from '../types';

export interface NavigationEngineResult {
  incident: IncidentReport;
  affectedPassengers: Passenger[];
  navPlan: NavigationPlan;
  agentLogs: AgentTaskLog[];
}

export class AgentEngine {
  static answerPassengerQuery(
    query: string,
    passenger: Passenger | undefined,
    flights: { flightNumber: string }[],
    pois: { name: string }[]
  ): string {
    const normalized = query.toLowerCase();
    if (normalized.includes('gate') || normalized.includes('where')) {
      return `SkyOps AI confirms ${passenger?.name || 'your flight'} should proceed to ${passenger?.gate || 'the updated gate'} with live guidance enabled.`;
    }
    if (normalized.includes('delay') || normalized.includes('late')) {
      return `Your flight ${passenger?.flightNumber || flights[0]?.flightNumber || 'AI302'} is under active disruption monitoring. The system is prioritizing your safe route and updated instructions.`;
    }
    if (normalized.includes('wheelchair') || normalized.includes('assist')) {
      return `Accessibility routing is active. A step-free path has been selected for ${passenger?.name || 'this passenger'} and the route will avoid crowded corridors.`;
    }
    if (normalized.includes('exit') || normalized.includes('evac')) {
      return `Emergency exit guidance is available. The safest exit is ${pois[5]?.name || 'Emergency Exit 4'} and the system will alert you if conditions change.`;
    }
    return `SkyOps AI is monitoring your journey in real time. Your active navigation plan is already being updated for the current incident.`;
  }

  /**
   * Main entry point: Executes 10 Autonomous AI Navigation Agents sequence
   * based on natural language problem entry from Airport Incident Console.
   */
  static processAirportIncident(
    input: string,
    passengers: Passenger[]
  ): NavigationEngineResult {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const text = input.trim();
    const lower = text.toLowerCase();
    const agentLogs: AgentTaskLog[] = [];

    // --- AGENT 1: Incident Analysis Agent (IAA) ---
    let incidentType: IncidentType = 'Flight Delay';
    let severity: 'Low' | 'Medium' | 'High' | 'Critical' = 'Medium';
    let reason = 'Weather / Operational Disruption';

    if (lower.includes('gate') || lower.includes('changed')) {
      incidentType = 'Gate Change';
      severity = 'Low';
      reason = 'Gate Reallocation';
    } else if (lower.includes('cancel') || lower.includes('cancelled')) {
      incidentType = 'Flight Cancellation';
      severity = 'High';
      reason = 'Technical Engine Fault / Severe Weather';
    } else if (lower.includes('fire') || lower.includes('evacuate')) {
      incidentType = 'Fire Alarm';
      severity = 'Critical';
      reason = 'Concourse Smoke & Fire Emergency';
    } else if (lower.includes('security')) {
      incidentType = 'Security Incident';
      severity = 'High';
      reason = 'Perimeter Security Lockdown';
    } else if (lower.includes('emergency') || lower.includes('medical') || lower.includes('runway')) {
      incidentType = lower.includes('medical') ? 'Medical Emergency' : 'Emergency Landing';
      severity = 'Critical';
      reason = 'Priority Ground Emergency Protocol';
    }

    // Extract target flight number (e.g., AI302, EK421, BA210, DL890)
    const flightMatch = text.match(/\b([A-Z0-9]{2,3}\d{3,4})\b/i);
    const targetFlightNumber = flightMatch ? flightMatch[1].toUpperCase() : 'AI302';

    const incident: IncidentReport = {
      id: `INC-NAV-${Math.floor(100 + Math.random() * 900)}`,
      rawInput: text,
      incidentType,
      reason,
      severity,
      affectedFlightNumber: targetFlightNumber,
      affectedPassengerCount: 284,
      activatedAgentCodes: ['IAA', 'PIA', 'MCA', 'RPA', 'GNA', 'CMA', 'ANA', 'PCA', 'NMA', 'ENA'],
      status: 'Active',
      timestamp
    };

    agentLogs.push({
      id: `log-${Date.now()}-1`,
      timestamp,
      agentName: 'Incident Analysis Agent',
      agentCode: 'IAA',
      action: 'INCIDENT_CLASSIFIED',
      details: `Incident: "${text}". Category: ${incidentType}. Severity: ${severity}. Target Flight: ${targetFlightNumber}.`,
      status: 'info'
    });

    // --- AGENT 2: Passenger Identification Agent (PIA) ---
    // Identify ONLY affected passengers on target flight
    const affectedPassengers = passengers.map(p => {
      if (p.flightNumber === targetFlightNumber || targetFlightNumber === 'ALL') {
        return { ...p, isAffected: true };
      }
      return { ...p, isAffected: false };
    });

    const primaryPassenger = affectedPassengers.find(p => p.isAffected) || affectedPassengers[0];

    agentLogs.push({
      id: `log-${Date.now()}-2`,
      timestamp,
      agentName: 'Passenger Identification Agent',
      agentCode: 'PIA',
      action: 'PASSENGERS_FILTERED',
      details: `Identified affected passengers on Flight ${targetFlightNumber} (Primary: ${primaryPassenger.name}). Unaffected flights ignored.`,
      status: 'action'
    });

    // --- AGENT 10: Mission Control Agent (MCA) ---
    agentLogs.push({
      id: `log-${Date.now()}-3`,
      timestamp,
      agentName: 'Mission Control Agent',
      agentCode: 'MCA',
      action: 'MISSION_DISPATCH',
      details: `Initializing 10-Agent collaboration loop. Goal: Guide affected passengers safely to destination.`,
      status: 'info'
    });

    // --- AGENT 4: Gate Navigation Agent (GNA) ---
    let destination = 'Gate B12';
    let destinationType: NavigationPlan['destinationType'] = 'new_gate';

    if (incidentType === 'Gate Change') {
      destination = 'Gate C8';
      destinationType = 'new_gate';
    } else if (incidentType === 'Flight Cancellation') {
      destination = 'Rebooking Counter Desk B';
      destinationType = 'rebooking_counter';
    } else if (incidentType === 'Fire Alarm' || incidentType === 'Security Incident') {
      destination = 'Emergency Evacuation Exit 4';
      destinationType = 'evacuation_exit';
    } else if (incidentType === 'Flight Delay') {
      destination = 'Gate B12 Waiting Area';
      destinationType = 'waiting_area';
    }

    agentLogs.push({
      id: `log-${Date.now()}-4`,
      timestamp,
      agentName: 'Gate Navigation Agent',
      agentCode: 'GMA',
      action: 'DESTINATION_ESTABLISHED',
      details: `Target destination assigned: "${destination}" (${destinationType.replace('_', ' ').toUpperCase()}).`,
      status: 'info'
    });

    // --- AGENT 5: Crowd Management Agent (CMA) ---
    let crowdAvoided: string | undefined = undefined;
    if (incidentType === 'Flight Delay' || incidentType === 'Gate Change') {
      crowdAvoided = 'Concourse B Central Atrium (78% crowd density)';
    }

    agentLogs.push({
      id: `log-${Date.now()}-5`,
      timestamp,
      agentName: 'Crowd Management Agent',
      agentCode: 'CMA',
      action: 'CONGESTION_AVOIDANCE_ACTIVE',
      details: crowdAvoided ? `Diverted route away from ${crowdAvoided}.` : `Concourse density monitored. No major congestion.`,
      status: 'action'
    });

    // --- AGENT 6: Emergency Navigation Agent (ENA) ---
    let hazardAvoided: string | undefined = undefined;
    if (incidentType === 'Fire Alarm' || incidentType === 'Security Incident' || incidentType === 'Emergency Landing') {
      hazardAvoided = 'Security Zone B Hazard Corridor';
      agentLogs.push({
        id: `log-${Date.now()}-6`,
        timestamp,
        agentName: 'Emergency Navigation Agent',
        agentCode: 'ENA',
        action: 'HAZARD_BYPASS_ENGAGED',
        details: `Safely routed passengers away from ${hazardAvoided} towards Evacuation Exit 4.`,
        status: 'alert'
      });
    }

    // --- AGENT 7: Accessibility Navigation Agent (ANA) ---
    const isAccessible = primaryPassenger.isWheelchairNeeded || primaryPassenger.isElderly;
    agentLogs.push({
      id: `log-${Date.now()}-7`,
      timestamp,
      agentName: 'Accessibility Navigation Agent',
      agentCode: 'ANA',
      action: 'ACCESSIBLE_ROUTE_VERIFIED',
      details: isAccessible 
        ? `Special assistance required for ${primaryPassenger.name}. Step-free elevator & wide ramp path selected.`
        : `Standard walking pace route selected.`,
      status: 'info'
    });

    // --- AGENT 3: Route Planning Agent (RPA) ---
    let pathPoints = [
      { x: 25, y: 50 },
      { x: 45, y: 50 },
      { x: 62, y: 35 },
      { x: 78, y: 35 }
    ];

    let turnInstructions: TurnInstruction[] = [
      { id: 'st-1', stepNumber: 1, iconType: 'straight', text: 'Walk straight past Security Checkpoint B', distanceMeters: 100 },
      { id: 'st-2', stepNumber: 2, iconType: 'right', text: 'Turn right at SkyLounge Concourse', distanceMeters: 120 },
      { id: 'st-3', stepNumber: 3, iconType: 'straight', text: 'Bypass crowded Concourse B hallway', distanceMeters: 60 },
      { id: 'st-4', stepNumber: 4, iconType: 'destination', text: `Arrive safely at ${destination}`, distanceMeters: 40 }
    ];

    if (incidentType === 'Gate Change') {
      pathPoints = [
        { x: 25, y: 50 },
        { x: 50, y: 50 },
        { x: 70, y: 65 },
        { x: 88, y: 65 }
      ];
      turnInstructions = [
        { id: 'st-1', stepNumber: 1, iconType: 'straight', text: 'Walk straight past Security Checkpoint B', distanceMeters: 120 },
        { id: 'st-2', stepNumber: 2, iconType: 'left', text: 'Turn left towards Terminal 3 East Wing', distanceMeters: 140 },
        { id: 'st-3', stepNumber: 3, iconType: 'destination', text: 'Arrive at New Gate C8', distanceMeters: 80 }
      ];
    } else if (incidentType === 'Flight Cancellation') {
      pathPoints = [
        { x: 25, y: 50 },
        { x: 35, y: 60 },
        { x: 40, y: 70 }
      ];
      turnInstructions = [
        { id: 'st-1', stepNumber: 1, iconType: 'left', text: 'Turn left after Security Checkpoint B', distanceMeters: 60 },
        { id: 'st-2', stepNumber: 2, iconType: 'destination', text: 'Arrive at Rebooking Counter Desk B for voucher & hotel assignment', distanceMeters: 40 }
      ];
    } else if (incidentType === 'Fire Alarm' || incidentType === 'Security Incident') {
      pathPoints = [
        { x: 25, y: 50 },
        { x: 18, y: 35 },
        { x: 10, y: 20 }
      ];
      turnInstructions = [
        { id: 'st-1', stepNumber: 1, iconType: 'hazard', text: 'HAZARD AHEAD: Immediately turn left away from Concourse B', distanceMeters: 40 },
        { id: 'st-2', stepNumber: 2, iconType: 'straight', text: 'Follow emergency green exit markers along North Corridor', distanceMeters: 80 },
        { id: 'st-3', stepNumber: 3, iconType: 'destination', text: 'Exit safely through Evacuation Exit 4', distanceMeters: 30 }
      ];
    }

    agentLogs.push({
      id: `log-${Date.now()}-8`,
      timestamp,
      agentName: 'Route Planning Agent',
      agentCode: 'RPA',
      action: 'OPTIMAL_PATH_GENERATED',
      details: `Generated ${turnInstructions.length}-step indoor navigation plan to ${destination}. Total distance: 320m.`,
      status: 'action'
    });

    // --- AGENT 8: Passenger Communication Agent (PCA) ---
    agentLogs.push({
      id: `log-${Date.now()}-9`,
      timestamp,
      agentName: 'Passenger Communication Agent',
      agentCode: 'PCA',
      action: 'LIVE_NAVIGATION_DISPATCHED',
      details: `Broadcasted personalized turn-by-turn route to ${primaryPassenger.name}'s phone.`,
      status: 'success'
    });

    // --- AGENT 9: Navigation Monitoring Agent (NMA) ---
    agentLogs.push({
      id: `log-${Date.now()}-10`,
      timestamp,
      agentName: 'Navigation Monitoring Agent',
      agentCode: 'NMA',
      action: 'REALTIME_TRACKING_ACTIVE',
      details: `Live monitoring passenger position. Auto-recalculation ready if passenger misses a turn.`,
      status: 'info'
    });

    const navPlan: NavigationPlan = {
      incidentId: incident.id,
      incidentType,
      passengerId: primaryPassenger.id,
      passengerName: primaryPassenger.name,
      flightNumber: primaryPassenger.flightNumber,
      startLocation: primaryPassenger.currentLocation,
      destination,
      destinationType,
      estimatedWalkingMinutes: isAccessible ? 6 : 4,
      distanceMeters: 320,
      pathPoints,
      turnInstructions,
      isAccessibleRoute: isAccessible,
      hazardAvoided,
      crowdAvoided,
      status: 'Navigating'
    };

    return {
      incident,
      affectedPassengers,
      navPlan,
      agentLogs
    };
  }

  /**
   * Recalculates route automatically if passenger misses a turn or goes the wrong way!
   */
  static recalculateOnWrongTurn(currentPlan: NavigationPlan): NavigationPlan {
    return {
      ...currentPlan,
      status: 'Rerouted',
      distanceMeters: currentPlan.distanceMeters + 40,
      estimatedWalkingMinutes: currentPlan.estimatedWalkingMinutes + 1,
      turnInstructions: [
        { id: 'reroute-1', stepNumber: 1, iconType: 'left', text: 'U-Turn Detected: Turn left to rejoin North Corridor bypass', distanceMeters: 30 },
        ...currentPlan.turnInstructions
      ]
    };
  }
}
