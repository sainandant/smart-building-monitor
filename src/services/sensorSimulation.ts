import type { SensorData, Zone, HistoricalData } from '../types';

// Building zones configuration
export const ZONES: Zone[] = [
  { id: 'zone-1', name: 'Floor 1 - Lobby', floor: 1, capacity: 50 },
  { id: 'zone-2', name: 'Floor 2 - Office A', floor: 2, capacity: 100 },
  { id: 'zone-3', name: 'Floor 3 - Office B', floor: 3, capacity: 100 },
  { id: 'zone-4', name: 'Floor 4 - Conference', floor: 4, capacity: 75 },
  { id: 'zone-5', name: 'Floor 5 - Server Room', floor: 5, capacity: 10 },
];

// Base parameters for realistic simulation
const BASE_PARAMS = {
  temperature: {
    normal: 22,
    variance: 2,
    serverRoomOffset: -4, // Server rooms are cooler
    dailyPattern: 1.5, // Temperature fluctuation throughout the day
  },
  occupancy: {
    lobbyMultiplier: 0.4, // Lobby has lower occupancy rate
    serverRoomMultiplier: 0.1, // Server room has minimal occupancy
    peakHours: [9, 10, 11, 14, 15, 16], // Business hours
  },
  energy: {
    baseLoad: 20, // kW
    perPersonLoad: 0.15, // kW per person
    hvacMultiplier: 0.05, // kW per degree difference from optimal
    serverRoomMultiplier: 5, // Server rooms use more energy
  },
};

// Historical data storage (last 24 hours)
const historicalDataMap = new Map<string, HistoricalData[]>();

/**
 * Generates realistic sensor data for a specific zone
 */
export function generateSensorData(zoneId: string): SensorData {
  const zone = ZONES.find(z => z.id === zoneId);
  if (!zone) {
    throw new Error(`Zone ${zoneId} not found`);
  }

  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();

  // Time-based factors
  const timeOfDayFactor = Math.sin(((hour + minute / 60) / 24) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;
  const isPeakHour = BASE_PARAMS.occupancy.peakHours.includes(hour);

  // Temperature simulation
  let temperature = BASE_PARAMS.temperature.normal;

  // Apply zone-specific adjustments
  if (zone.name.includes('Server Room')) {
    temperature += BASE_PARAMS.temperature.serverRoomOffset;
  }

  // Add daily pattern and random variance
  temperature += BASE_PARAMS.temperature.dailyPattern * timeOfDayFactor;
  temperature += (Math.random() - 0.5) * BASE_PARAMS.temperature.variance;

  // Occasional temperature spikes (5% chance)
  if (Math.random() < 0.05) {
    temperature += Math.random() * 3;
  }

  // Occupancy simulation
  let occupancyRate = isPeakHour ? 0.6 + Math.random() * 0.3 : 0.2 + Math.random() * 0.3;

  if (zone.name.includes('Lobby')) {
    occupancyRate *= BASE_PARAMS.occupancy.lobbyMultiplier;
  } else if (zone.name.includes('Server Room')) {
    occupancyRate = BASE_PARAMS.occupancy.serverRoomMultiplier;
  }

  // Add some variance during peak hours
  if (isPeakHour) {
    occupancyRate += (Math.random() - 0.5) * 0.2;
  }

  const occupancy = Math.round(Math.max(0, Math.min(zone.capacity, zone.capacity * occupancyRate)));

  // Energy usage simulation
  let energyUsage = BASE_PARAMS.energy.baseLoad;

  // Add occupancy-based energy
  energyUsage += occupancy * BASE_PARAMS.energy.perPersonLoad;

  // Add HVAC energy based on temperature difference
  const tempDifference = Math.abs(temperature - BASE_PARAMS.temperature.normal);
  energyUsage += tempDifference * BASE_PARAMS.energy.hvacMultiplier;

  // Server room uses significantly more energy
  if (zone.name.includes('Server Room')) {
    energyUsage *= BASE_PARAMS.energy.serverRoomMultiplier;
  }

  // Add some random variance
  energyUsage += (Math.random() - 0.5) * 5;
  energyUsage = Math.max(0, energyUsage);

  // Occasional energy spikes (3% chance)
  if (Math.random() < 0.03) {
    energyUsage *= 1.2 + Math.random() * 0.3;
  }

  const sensorData: SensorData = {
    temperature: Math.round(temperature * 10) / 10,
    occupancy,
    energyUsage: Math.round(energyUsage * 10) / 10,
    timestamp: now,
    zoneId,
  };

  // Store in historical data
  updateHistoricalData(zoneId, sensorData);

  return sensorData;
}

/**
 * Updates historical data for a zone (maintains last 24 hours)
 */
function updateHistoricalData(zoneId: string, sensorData: SensorData): void {
  if (!historicalDataMap.has(zoneId)) {
    historicalDataMap.set(zoneId, []);
  }

  const history = historicalDataMap.get(zoneId)!;
  history.push({
    timestamp: sensorData.timestamp,
    temperature: sensorData.temperature,
    energyUsage: sensorData.energyUsage,
  });

  // Keep only last 24 hours of data (288 data points at 5-minute intervals)
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  historicalDataMap.set(
    zoneId,
    history.filter(data => data.timestamp >= oneDayAgo)
  );
}

/**
 * Gets historical data for a zone
 */
export function getHistoricalData(zoneId: string, hours: number = 24): HistoricalData[] {
  if (!historicalDataMap.has(zoneId)) {
    // Generate initial historical data
    generateInitialHistoricalData(zoneId, hours);
  }

  const cutoffTime = new Date(Date.now() - hours * 60 * 60 * 1000);
  return historicalDataMap.get(zoneId)?.filter(data => data.timestamp >= cutoffTime) || [];
}

/**
 * Generates initial historical data for a zone (for first load)
 */
function generateInitialHistoricalData(zoneId: string, hours: number): void {
  const history: HistoricalData[] = [];
  const now = Date.now();
  const interval = 5 * 60 * 1000; // 5 minutes
  const dataPoints = (hours * 60 * 60 * 1000) / interval;

  for (let i = dataPoints; i >= 0; i--) {
    const timestamp = new Date(now - i * interval);
    const hour = timestamp.getHours();
    const isPeakHour = BASE_PARAMS.occupancy.peakHours.includes(hour);

    // Simplified historical generation
    const timeOfDayFactor = Math.sin(((hour) / 24) * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5;

    let temperature = BASE_PARAMS.temperature.normal;
    temperature += BASE_PARAMS.temperature.dailyPattern * timeOfDayFactor;
    temperature += (Math.random() - 0.5) * BASE_PARAMS.temperature.variance;

    let energyUsage = BASE_PARAMS.energy.baseLoad + (isPeakHour ? 15 : 5);
    energyUsage += (Math.random() - 0.5) * 10;

    history.push({
      timestamp,
      temperature: Math.round(temperature * 10) / 10,
      energyUsage: Math.round(energyUsage * 10) / 10,
    });
  }

  historicalDataMap.set(zoneId, history);
}

/**
 * Simulates a specific scenario for testing
 */
export function simulateScenario(scenario: 'normal' | 'high-temp' | 'high-occupancy' | 'high-energy', zoneId: string): SensorData {
  const normalData = generateSensorData(zoneId);

  switch (scenario) {
    case 'high-temp':
      return { ...normalData, temperature: 28 + Math.random() * 2 };
    case 'high-occupancy':
      const zone = ZONES.find(z => z.id === zoneId);
      return { ...normalData, occupancy: Math.round((zone?.capacity || 100) * 0.95) };
    case 'high-energy':
      return { ...normalData, energyUsage: normalData.energyUsage * 2 };
    default:
      return normalData;
  }
}
