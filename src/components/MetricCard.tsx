import React from 'react';
import type { MetricCardProps } from '../types';

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  unit,
  icon,
  trend,
  status = 'normal'
}) => {
  const getStatusStyles = () => {
    switch (status) {
      case 'critical':
        return 'border-red-500 bg-red-50';
      case 'warning':
        return 'border-yellow-500 bg-yellow-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };

  const getStatusIndicator = () => {
    switch (status) {
      case 'critical':
        return <div className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full animate-pulse" />;
      case 'warning':
        return <div className="absolute top-3 right-3 w-3 h-3 bg-yellow-500 rounded-full animate-pulse" />;
      default:
        return null;
    }
  };

  return (
    <div className={`relative rounded-lg border-2 p-6 shadow-sm transition-all hover:shadow-md ${getStatusStyles()}`}>
      {getStatusIndicator()}

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-gray-900">
            {typeof value === 'number' ? value.toFixed(1) : value}
          </span>
          <span className="text-lg text-gray-500">{unit}</span>
        </div>

        {trend && (
          <div className="flex items-center space-x-1 text-sm">
            <span className={trend.isPositive ? 'text-green-600' : 'text-red-600'}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}%
            </span>
            <span className="text-gray-500">vs. avg</span>
          </div>
        )}

        {status !== 'normal' && (
          <div className="mt-2 pt-2 border-t border-gray-200">
            <span className={`text-xs font-medium ${
              status === 'critical' ? 'text-red-600' : 'text-yellow-600'
            }`}>
              {status === 'critical' ? 'CRITICAL ALERT' : 'WARNING'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetricCard;
