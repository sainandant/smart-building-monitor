import type { SensorData, Anomaly, Zone } from '../types';

// Threshold configurations
const THRESHOLDS = {
  temperature: {
    optimal: 22,
    warning: 25,
    critical: 27,
    low: 18,
  },
  occupancy: {
    warningPercent: 0.8, // 80% capacity
    criticalPercent: 0.95, // 95% capacity
  },
  energy: {
    normalMax: 50, // kW
    warningMultiplier: 1.5,
    criticalMultiplier: 2.0,
  },
};

/**
 * Detects anomalies in sensor data
 */
export function detectAnomalies(sensorData: SensorData, zone: Zone): Anomaly[] {
  const anomalies: Anomaly[] = [];
  const { temperature, occupancy, energyUsage, timestamp } = sensorData;

  // Temperature anomalies
  if (temperature >= THRESHOLDS.temperature.critical) {
    anomalies.push({
      id: `temp-critical-${timestamp.getTime()}`,
      type: 'temperature',
      severity: 'high',
      message: `Critical temperature: ${temperature}°C in ${zone.name}. HVAC system may be malfunctioning.`,
      timestamp,
      value: temperature,
      threshold: THRESHOLDS.temperature.critical,
    });
  } else if (temperature >= THRESHOLDS.temperature.warning) {
    anomalies.push({
      id: `temp-warning-${timestamp.getTime()}`,
      type: 'temperature',
      severity: 'medium',
      message: `High temperature: ${temperature}°C in ${zone.name}. Consider adjusting HVAC settings.`,
      timestamp,
      value: temperature,
      threshold: THRESHOLDS.temperature.warning,
    });
  } else if (temperature <= THRESHOLDS.temperature.low) {
    anomalies.push({
      id: `temp-low-${timestamp.getTime()}`,
      type: 'temperature',
      severity: 'low',
      message: `Low temperature: ${temperature}°C in ${zone.name}. Heating may be needed.`,
      timestamp,
      value: temperature,
      threshold: THRESHOLDS.temperature.low,
    });
  }

  // Occupancy anomalies
  const occupancyPercent = occupancy / zone.capacity;

  if (occupancyPercent >= THRESHOLDS.occupancy.criticalPercent) {
    anomalies.push({
      id: `occupancy-critical-${timestamp.getTime()}`,
      type: 'occupancy',
      severity: 'high',
      message: `Critical occupancy: ${occupancy}/${zone.capacity} (${Math.round(occupancyPercent * 100)}%) in ${zone.name}. Near maximum capacity.`,
      timestamp,
      value: occupancy,
      threshold: zone.capacity * THRESHOLDS.occupancy.criticalPercent,
    });
  } else if (occupancyPercent >= THRESHOLDS.occupancy.warningPercent) {
    anomalies.push({
      id: `occupancy-warning-${timestamp.getTime()}`,
      type: 'occupancy',
      severity: 'medium',
      message: `High occupancy: ${occupancy}/${zone.capacity} (${Math.round(occupancyPercent * 100)}%) in ${zone.name}.`,
      timestamp,
      value: occupancy,
      threshold: zone.capacity * THRESHOLDS.occupancy.warningPercent,
    });
  }

  // Energy usage anomalies
  const criticalEnergyThreshold = THRESHOLDS.energy.normalMax * THRESHOLDS.energy.criticalMultiplier;
  const warningEnergyThreshold = THRESHOLDS.energy.normalMax * THRESHOLDS.energy.warningMultiplier;

  if (energyUsage >= criticalEnergyThreshold) {
    anomalies.push({
      id: `energy-critical-${timestamp.getTime()}`,
      type: 'energy',
      severity: 'high',
      message: `Critical energy usage: ${energyUsage} kW in ${zone.name}. Investigate for equipment malfunction or unusual load.`,
      timestamp,
      value: energyUsage,
      threshold: criticalEnergyThreshold,
    });
  } else if (energyUsage >= warningEnergyThreshold) {
    anomalies.push({
      id: `energy-warning-${timestamp.getTime()}`,
      type: 'energy',
      severity: 'medium',
      message: `Elevated energy usage: ${energyUsage} kW in ${zone.name}. Higher than normal consumption detected.`,
      timestamp,
      value: energyUsage,
      threshold: warningEnergyThreshold,
    });
  }

  return anomalies;
}

/**
 * Gets the status level for a specific metric
 */
export function getMetricStatus(
  type: 'temperature' | 'occupancy' | 'energy',
  value: number,
  zone?: Zone
): 'normal' | 'warning' | 'critical' {
  switch (type) {
    case 'temperature':
      if (value >= THRESHOLDS.temperature.critical || value <= THRESHOLDS.temperature.low) {
        return 'critical';
      }
      if (value >= THRESHOLDS.temperature.warning) {
        return 'warning';
      }
      return 'normal';

    case 'occupancy':
      if (!zone) return 'normal';
      const occupancyPercent = value / zone.capacity;
      if (occupancyPercent >= THRESHOLDS.occupancy.criticalPercent) {
        return 'critical';
      }
      if (occupancyPercent >= THRESHOLDS.occupancy.warningPercent) {
        return 'warning';
      }
      return 'normal';

    case 'energy':
      if (value >= THRESHOLDS.energy.normalMax * THRESHOLDS.energy.criticalMultiplier) {
        return 'critical';
      }
      if (value >= THRESHOLDS.energy.normalMax * THRESHOLDS.energy.warningMultiplier) {
        return 'warning';
      }
      return 'normal';

    default:
      return 'normal';
  }
}

/**
 * Calculates trend from historical values
 */
export function calculateTrend(currentValue: number, historicalValues: number[]): {
  value: number;
  isPositive: boolean;
} {
  if (historicalValues.length === 0) {
    return { value: 0, isPositive: true };
  }

  const averageHistorical = historicalValues.reduce((sum, val) => sum + val, 0) / historicalValues.length;
  const percentChange = ((currentValue - averageHistorical) / averageHistorical) * 100;

  return {
    value: Math.abs(Math.round(percentChange * 10) / 10),
    isPositive: percentChange >= 0,
  };
}

/**
 * Formats anomaly severity for display
 */
export function getSeverityColor(severity: Anomaly['severity']): string {
  switch (severity) {
    case 'high':
      return 'bg-red-100 border-red-400 text-red-800';
    case 'medium':
      return 'bg-yellow-100 border-yellow-400 text-yellow-800';
    case 'low':
      return 'bg-blue-100 border-blue-400 text-blue-800';
    default:
      return 'bg-gray-100 border-gray-400 text-gray-800';
  }
}

/**
 * Gets severity icon
 */
export function getSeverityIcon(severity: Anomaly['severity']): string {
  switch (severity) {
    case 'high':
      return '🚨';
    case 'medium':
      return '⚠️';
    case 'low':
      return 'ℹ️';
    default:
      return '•';
  }
}
