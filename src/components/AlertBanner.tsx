import React from 'react';
import type { Anomaly } from '../types';
import { getSeverityColor, getSeverityIcon } from '../services/anomalyDetection';
import { format } from 'date-fns';

interface AlertBannerProps {
  anomalies: Anomaly[];
  onDismiss?: (anomalyId: string) => void;
}

const AlertBanner: React.FC<AlertBannerProps> = ({ anomalies, onDismiss }) => {
  if (anomalies.length === 0) {
    return (
      <div className="bg-green-50 border-l-4 border-green-500 rounded-lg p-4 shadow-sm">
        <div className="flex items-center">
          <span className="text-2xl mr-3">✓</span>
          <div>
            <h3 className="text-sm font-semibold text-green-800">All Systems Normal</h3>
            <p className="text-sm text-green-700">No anomalies detected. All metrics within acceptable ranges.</p>
          </div>
        </div>
      </div>
    );
  }

  // Sort by severity: high -> medium -> low
  const sortedAnomalies = [...anomalies].sort((a, b) => {
    const severityOrder = { high: 0, medium: 1, low: 2 };
    return severityOrder[a.severity] - severityOrder[b.severity];
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
        <span className="text-sm text-gray-500">
          {anomalies.length} {anomalies.length === 1 ? 'alert' : 'alerts'}
        </span>
      </div>

      <div className="space-y-2 max-h-60 overflow-y-auto">
        {sortedAnomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            className={`border-l-4 rounded-lg p-4 shadow-sm transition-all ${getSeverityColor(anomaly.severity)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <span className="text-xl flex-shrink-0">{getSeverityIcon(anomaly.severity)}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      {anomaly.type}
                    </span>
                    <span className="text-xs text-gray-500">
                      {format(anomaly.timestamp, 'HH:mm:ss')}
                    </span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{anomaly.message}</p>
                  <div className="mt-2 flex items-center space-x-4 text-xs">
                    <span>
                      <span className="font-semibold">Current:</span> {anomaly.value.toFixed(1)}
                    </span>
                    <span>
                      <span className="font-semibold">Threshold:</span> {anomaly.threshold.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
              {onDismiss && (
                <button
                  onClick={() => onDismiss(anomaly.id)}
                  className="ml-4 text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
                  aria-label="Dismiss alert"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertBanner;
