export interface SensorData {
  temperature: number;
  occupancy: number;
  energyUsage: number;
  timestamp: Date;
  zoneId: string;
}

export interface Zone {
  id: string;
  name: string;
  floor: number;
  capacity: number;
}

export interface Anomaly {
  id: string;
  type: 'temperature' | 'occupancy' | 'energy';
  severity: 'low' | 'medium' | 'high';
  message: string;
  timestamp: Date;
  value: number;
  threshold: number;
}

export interface HistoricalData {
  timestamp: Date;
  temperature: number;
  energyUsage: number;
}

export interface MetricCardProps {
  title: string;
  value: number;
  unit: string;
  icon: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  status?: 'normal' | 'warning' | 'critical';
}

export interface ChartDataPoint {
  time: string;
  value: number;
}
