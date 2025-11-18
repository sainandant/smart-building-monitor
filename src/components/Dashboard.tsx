import React, { useState, useEffect, useCallback } from 'react';
import type { SensorData, Anomaly, HistoricalData } from '../types';
import { ZONES, generateSensorData, getHistoricalData } from '../services/sensorSimulation';
import { detectAnomalies, getMetricStatus, calculateTrend } from '../services/anomalyDetection';
import MetricCard from './MetricCard';
import TemperatureChart from './TemperatureChart';
import EnergyChart from './EnergyChart';
import AlertBanner from './AlertBanner';
import ZoneSelector from './ZoneSelector';

const UPDATE_INTERVAL = 5000; // 5 seconds

const Dashboard: React.FC = () => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(ZONES[0].id);
  const [currentData, setCurrentData] = useState<SensorData | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalData[]>([]);
  const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
  const [isLive, setIsLive] = useState<boolean>(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const selectedZone = ZONES.find(z => z.id === selectedZoneId)!;

  // Update sensor data
  const updateData = useCallback(() => {
    if (!isLive) return;

    const newData = generateSensorData(selectedZoneId);
    setCurrentData(newData);
    setLastUpdate(new Date());

    // Update historical data
    const history = getHistoricalData(selectedZoneId, 24);
    setHistoricalData(history);

    // Detect anomalies
    const detectedAnomalies = detectAnomalies(newData, selectedZone);
    setAnomalies(detectedAnomalies);
  }, [selectedZoneId, selectedZone, isLive]);

  // Initial load and periodic updates
  useEffect(() => {
    updateData();
    const interval = setInterval(updateData, UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, [updateData]);

  // Handle zone change
  const handleZoneChange = (zoneId: string) => {
    setSelectedZoneId(zoneId);
    setAnomalies([]);
  };

  // Toggle live updates
  const toggleLive = () => {
    setIsLive(!isLive);
  };

  // Calculate trends
  const temperatureTrend = currentData && historicalData.length > 0
    ? calculateTrend(
        currentData.temperature,
        historicalData.slice(-12).map(d => d.temperature)
      )
    : undefined;

  const energyTrend = currentData && historicalData.length > 0
    ? calculateTrend(
        currentData.energyUsage,
        historicalData.slice(-12).map(d => d.energyUsage)
      )
    : undefined;

  if (!currentData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Smart Building Monitor
              </h1>
              <p className="text-gray-600">
                Real-time IoT sensor monitoring and anomaly detection
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <ZoneSelector
                zones={ZONES}
                selectedZoneId={selectedZoneId}
                onZoneChange={handleZoneChange}
              />
              <button
                onClick={toggleLive}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all shadow-sm ${
                  isLive
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-600 text-white hover:bg-gray-700'
                }`}
              >
                {isLive ? (
                  <>
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                    <span>Live</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    <span>Paused</span>
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Last updated: {lastUpdate.toLocaleTimeString()} {isLive && '• Auto-refresh every 5s'}
          </div>
        </div>

        {/* Alert Banner */}
        <div className="mb-8">
          <AlertBanner anomalies={anomalies} />
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            title="Temperature"
            value={currentData.temperature}
            unit="°C"
            icon="🌡️"
            trend={temperatureTrend}
            status={getMetricStatus('temperature', currentData.temperature)}
          />
          <MetricCard
            title="Occupancy"
            value={currentData.occupancy}
            unit={`/ ${selectedZone.capacity}`}
            icon="👥"
            status={getMetricStatus('occupancy', currentData.occupancy, selectedZone)}
          />
          <MetricCard
            title="Energy Usage"
            value={currentData.energyUsage}
            unit="kW"
            icon="⚡"
            trend={energyTrend}
            status={getMetricStatus('energy', currentData.energyUsage)}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TemperatureChart data={historicalData} zoneName={selectedZone.name} />
          <EnergyChart data={historicalData} zoneName={selectedZone.name} />
        </div>

        {/* Zone Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Zone Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Zone Name</p>
              <p className="text-lg font-semibold text-gray-900">{selectedZone.name}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Floor</p>
              <p className="text-lg font-semibold text-gray-900">Floor {selectedZone.floor}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Max Capacity</p>
              <p className="text-lg font-semibold text-gray-900">{selectedZone.capacity} people</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Occupancy Rate</p>
              <p className="text-lg font-semibold text-gray-900">
                {((currentData.occupancy / selectedZone.capacity) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>Smart Building Monitor • Built with React + TypeScript + Vite</p>
          <p className="mt-1">Real-time IoT simulation for facility management</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
