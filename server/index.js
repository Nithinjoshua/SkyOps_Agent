import { createServer } from 'node:http';

const passengers = [
  {
    id: 'p-1',
    name: 'Maya Chen',
    boardingPassId: 'BP-2214',
    flightNumber: 'AI302',
    seat: '12A',
    gate: 'B12',
    terminal: 'T3',
    isWheelchairNeeded: false,
    isElderly: false,
    currentLocation: 'Terminal 3 Security Checkpoint',
    isAffected: true,
    class: 'Business'
  },
  {
    id: 'p-2',
    name: 'Omar Hassan',
    boardingPassId: 'BP-2215',
    flightNumber: 'AI302',
    seat: '14C',
    gate: 'B12',
    terminal: 'T3',
    isWheelchairNeeded: true,
    isElderly: true,
    currentLocation: 'Terminal 3 Lounge',
    isAffected: true,
    class: 'Economy'
  },
  {
    id: 'p-3',
    name: 'Lina Park',
    boardingPassId: 'BP-2216',
    flightNumber: 'EK421',
    seat: '09D',
    gate: 'C8',
    terminal: 'T3',
    isWheelchairNeeded: false,
    isElderly: false,
    currentLocation: 'Concierge Desk',
    isAffected: false,
    class: 'Economy'
  }
];

function getTimestamp() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function classifyIncident(text) {
  const lower = text.toLowerCase();
  let incidentType = 'Flight Delay';
  let severity = 'Medium';
  let reason = 'Weather / Operational Disruption';
  let destination = 'Gate B12 Waiting Area';
  let destinationType = 'waiting_area';
  let hazardAvoided;
  let crowdAvoided;
  let estimatedWalkingMinutes = 4;
  let distanceMeters = 320;

  if (lower.includes('gate') || lower.includes('changed')) {
    incidentType = 'Gate Change';
    severity = 'Medium';
    reason = 'Gate Reallocation';
    destination = 'Gate C8';
    destinationType = 'new_gate';
    crowdAvoided = 'Concourse B Central Atrium';
    estimatedWalkingMinutes = 5;
    distanceMeters = 360;
  } else if (lower.includes('cancel') || lower.includes('cancelled')) {
    incidentType = 'Flight Cancellation';
    severity = 'High';
    reason = 'Operational Disruption';
    destination = 'Rebooking Counter Desk B';
    destinationType = 'rebooking_counter';
    crowdAvoided = 'North Concourse Queue';
    estimatedWalkingMinutes = 6;
    distanceMeters = 410;
  } else if (lower.includes('security')) {
    incidentType = 'Security Incident';
    severity = 'High';
    reason = 'Security Response';
    destination = 'Emergency Evacuation Exit 4';
    destinationType = 'evacuation_exit';
    hazardAvoided = 'Security Zone B';
    estimatedWalkingMinutes = 5;
    distanceMeters = 280;
  } else if (lower.includes('fire') || lower.includes('evacuate')) {
    incidentType = 'Fire Alarm';
    severity = 'Critical';
    reason = 'Emergency Evacuation';
    destination = 'Emergency Evacuation Exit 4';
    destinationType = 'evacuation_exit';
    hazardAvoided = 'Smoke Corridor';
    estimatedWalkingMinutes = 4;
    distanceMeters = 260;
  } else if (lower.includes('medical') || lower.includes('emergency')) {
    incidentType = 'Medical Emergency';
    severity = 'Critical';
    reason = 'Priority Medical Support';
    destination = 'Medical Point B';
    destinationType = 'accessible_lounge';
    hazardAvoided = 'Crowded Transfer Corridor';
    estimatedWalkingMinutes = 5;
    distanceMeters = 300;
  }

  return { incidentType, severity, reason, destination, destinationType, hazardAvoided, crowdAvoided, estimatedWalkingMinutes, distanceMeters };
}

function createAgentLogs(timestamp, incidentType, targetFlightNumber, primaryPassenger, destination, hazardAvoided) {
  const logs = [
    {
      id: `log-${Date.now()}-1`,
      timestamp,
      agentName: 'Incident Analysis Agent',
      agentCode: 'IAA',
      action: 'INCIDENT_CLASSIFIED',
      details: `Mission Control reviewed the incident and classified it as ${incidentType}.`,
      status: 'info'
    },
    {
      id: `log-${Date.now()}-2`,
      timestamp,
      agentName: 'Passenger Identification Agent',
      agentCode: 'PIA',
      action: 'AFFECTED_PASSENGERS_IDENTIFIED',
      details: `Affected passenger group isolated for Flight ${targetFlightNumber}. Primary passenger: ${primaryPassenger.name}.`,
      status: 'action'
    },
    {
      id: `log-${Date.now()}-3`,
      timestamp,
      agentName: 'Mission Control Agent',
      agentCode: 'MCA',
      action: 'MISSION_CONTROL_ACTIVE',
      details: 'Mission Control orchestrated the complete navigation workflow internally without external endpoint calls.',
      status: 'success'
    },
    {
      id: `log-${Date.now()}-4`,
      timestamp,
      agentName: 'Gate Navigation Agent',
      agentCode: 'GNA',
      action: 'DESTINATION_ASSIGNED',
      details: `Navigation destination established as ${destination}.`,
      status: 'info'
    },
    {
      id: `log-${Date.now()}-5`,
      timestamp,
      agentName: 'Crowd Management Agent',
      agentCode: 'CMA',
      action: 'ROUTE_DECONGESTED',
      details: hazardAvoided ? `Approach adjusted to avoid ${hazardAvoided}.` : 'Crowding risk monitored and a safer corridor selected.',
      status: 'action'
    },
    {
      id: `log-${Date.now()}-6`,
      timestamp,
      agentName: 'Emergency Navigation Agent',
      agentCode: 'ENA',
      action: 'EMERGENCY_PATH_PREPARED',
      details: hazardAvoided ? `Emergency path activated around ${hazardAvoided}.` : 'Standard emergency monitoring remained active.',
      status: 'alert'
    },
    {
      id: `log-${Date.now()}-7`,
      timestamp,
      agentName: 'Accessibility Navigation Agent',
      agentCode: 'ANA',
      action: 'ACCESSIBILITY_ROUTE_CONFIRMED',
      details: primaryPassenger.isWheelchairNeeded || primaryPassenger.isElderly ? 'Accessible route and elevator guidance selected.' : 'Standard route confirmed for this passenger.',
      status: 'info'
    },
    {
      id: `log-${Date.now()}-8`,
      timestamp,
      agentName: 'Route Planning Agent',
      agentCode: 'RPA',
      action: 'NAVIGATION_PLAN_GENERATED',
      details: `Safe indoor route generated with ${destination} as the arrival point.`,
      status: 'action'
    },
    {
      id: `log-${Date.now()}-9`,
      timestamp,
      agentName: 'Passenger Communication Agent',
      agentCode: 'PCA',
      action: 'CUSTOM_NOTIFICATION_SENT',
      details: `Personalized guidance sent to ${primaryPassenger.name}.`,
      status: 'success'
    },
    {
      id: `log-${Date.now()}-10`,
      timestamp,
      agentName: 'Navigation Monitoring Agent',
      agentCode: 'NMA',
      action: 'MONITORING_ACTIVE',
      details: 'Live passenger monitoring remains active until arrival at the destination.',
      status: 'info'
    }
  ];

  return logs;
}

function buildNavigationPlan(incident, targetFlightNumber, primaryPassenger, destination, destinationType, hazardAvoided, crowdAvoided, estimatedWalkingMinutes, distanceMeters) {
  const pathPoints = incident.incidentType === 'Gate Change'
    ? [
        { x: 24, y: 54 },
        { x: 45, y: 54 },
        { x: 64, y: 68 },
        { x: 82, y: 68 }
      ]
    : incident.incidentType === 'Flight Cancellation'
      ? [
          { x: 24, y: 54 },
          { x: 36, y: 60 },
          { x: 44, y: 72 }
        ]
      : incident.incidentType === 'Fire Alarm' || incident.incidentType === 'Security Incident'
        ? [
            { x: 24, y: 54 },
            { x: 18, y: 36 },
            { x: 10, y: 22 }
          ]
        : [
            { x: 24, y: 54 },
            { x: 46, y: 54 },
            { x: 62, y: 38 },
            { x: 80, y: 38 }
          ];

  const turnInstructions = incident.incidentType === 'Gate Change'
    ? [
        { id: 'step-1', stepNumber: 1, iconType: 'straight', text: 'Proceed straight past the security checkpoint and follow the east wing signage.', distanceMeters: 120 },
        { id: 'step-2', stepNumber: 2, iconType: 'left', text: 'Turn left toward Terminal 3 East Wing.', distanceMeters: 140 },
        { id: 'step-3', stepNumber: 3, iconType: 'destination', text: `Arrive safely at ${destination}.`, distanceMeters: 80 }
      ]
    : incident.incidentType === 'Flight Cancellation'
      ? [
          { id: 'step-1', stepNumber: 1, iconType: 'left', text: 'Turn left after the checkpoint and continue to the rebooking desk corridor.', distanceMeters: 80 },
          { id: 'step-2', stepNumber: 2, iconType: 'destination', text: `Arrive at ${destination}.`, distanceMeters: 50 }
        ]
      : incident.incidentType === 'Fire Alarm' || incident.incidentType === 'Security Incident'
        ? [
            { id: 'step-1', stepNumber: 1, iconType: 'hazard', text: 'Immediate left turn to avoid the restricted corridor.', distanceMeters: 50 },
            { id: 'step-2', stepNumber: 2, iconType: 'straight', text: 'Follow emergency green markers to the north exit corridor.', distanceMeters: 90 },
            { id: 'step-3', stepNumber: 3, iconType: 'destination', text: `Reach ${destination}.`, distanceMeters: 30 }
          ]
        : [
            { id: 'step-1', stepNumber: 1, iconType: 'straight', text: 'Walk straight through the concourse toward the departure gate corridor.', distanceMeters: 100 },
            { id: 'step-2', stepNumber: 2, iconType: 'right', text: 'Turn right at the SkyLounge wayfinding node.', distanceMeters: 120 },
            { id: 'step-3', stepNumber: 3, iconType: 'destination', text: `Arrive safely at ${destination}.`, distanceMeters: 40 }
          ];

  return {
    incidentId: incident.id,
    incidentType: incident.incidentType,
    passengerId: primaryPassenger.id,
    passengerName: primaryPassenger.name,
    flightNumber: targetFlightNumber,
    startLocation: primaryPassenger.currentLocation,
    destination,
    destinationType,
    estimatedWalkingMinutes,
    distanceMeters,
    pathPoints,
    turnInstructions,
    isAccessibleRoute: primaryPassenger.isWheelchairNeeded || primaryPassenger.isElderly,
    hazardAvoided,
    crowdAvoided,
    status: 'Navigating'
  };
}

function orchestrateIncident(text) {
  const timestamp = getTimestamp();
  const lower = text.toLowerCase();
  const flightMatch = text.match(/\b([A-Z0-9]{2,3}\d{3,4})\b/i);
  const targetFlightNumber = flightMatch ? flightMatch[1].toUpperCase() : 'AI302';
  const classification = classifyIncident(text);
  const affectedPassengers = passengers.map((passenger) => ({
    ...passenger,
    isAffected: passenger.flightNumber === targetFlightNumber
  }));
  const primaryPassenger = affectedPassengers.find((passenger) => passenger.isAffected) || affectedPassengers[0];
  const incident = {
    id: `INC-NAV-${Math.floor(100 + Math.random() * 900)}`,
    rawInput: text,
    incidentType: classification.incidentType,
    reason: classification.reason,
    severity: classification.severity,
    affectedFlightNumber: targetFlightNumber,
    affectedPassengerCount: affectedPassengers.filter((passenger) => passenger.isAffected).length || 1,
    activatedAgentCodes: ['IAA', 'PIA', 'MCA', 'RPA', 'GNA', 'CMA', 'ANA', 'PCA', 'NMA', 'ENA'],
    status: 'Active',
    timestamp
  };

  const agentLogs = createAgentLogs(timestamp, incident.incidentType, targetFlightNumber, primaryPassenger, classification.destination, classification.hazardAvoided);
  const navPlan = buildNavigationPlan(
    incident,
    targetFlightNumber,
    primaryPassenger,
    classification.destination,
    classification.destinationType,
    classification.hazardAvoided,
    classification.crowdAvoided,
    classification.estimatedWalkingMinutes,
    classification.distanceMeters
  );

  const notifications = [
    {
      id: `n-${Date.now()}-1`,
      type: 'navigation',
      flightNumber: targetFlightNumber,
      title: 'AI Mission Control Active',
      message: `Personalized navigation has been generated for ${primaryPassenger.name}.`,
      severity: 'high',
      read: false,
      version: 1,
      timestamp
    },
    {
      id: `n-${Date.now()}-2`,
      type: 'gate',
      flightNumber: targetFlightNumber,
      title: 'Route Updated',
      message: `The safest indoor route now leads to ${classification.destination}.`,
      severity: 'medium',
      read: false,
      version: 1,
      timestamp
    }
  ];

  return {
    incident,
    affectedPassengers,
    navPlan,
    agentLogs,
    notifications,
    workflowStatus: lower.includes('gate') || lower.includes('changed') ? 'Generating Navigation Plan...' : 'Passenger Navigation Ready...',
    statusMessage: 'AI Mission Control Activated...'
  };
}

const server = createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  if (req.method === 'POST' && req.url === '/api/incident/analyze') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const payload = body ? JSON.parse(body) : {};
        const incidentText = payload.incidentText || payload.input || '';
        const result = orchestrateIncident(incidentText || 'Flight AI302 delayed by 45 minutes due to heavy rain.');
        res.writeHead(200, {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify(result));
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
        res.end(JSON.stringify({ error: 'Mission Control failed to process the incident.' }));
      }
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
  res.end(JSON.stringify({ error: 'Route not found.' }));
});

const PORT = Number(process.env.PORT || 3001);
server.listen(PORT, () => {
  console.log(`Mission Control API listening on http://localhost:${PORT}`);
});
