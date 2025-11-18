import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { HistoricalData } from '../types';
import { format } from 'date-fns';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface EnergyChartProps {
  data: HistoricalData[];
  zoneName: string;
}

const EnergyChart: React.FC<EnergyChartProps> = ({ data, zoneName }) => {
  // Group data by hour and average
  const hourlyData = React.useMemo(() => {
    const grouped = new Map<string, number[]>();

    data.forEach(d => {
      const hour = format(d.timestamp, 'HH:00');
      if (!grouped.has(hour)) {
        grouped.set(hour, []);
      }
      grouped.get(hour)!.push(d.energyUsage);
    });

    const result: { hour: string; avgEnergy: number }[] = [];
    grouped.forEach((values, hour) => {
      const avg = values.reduce((sum, val) => sum + val, 0) / values.length;
      result.push({ hour, avgEnergy: avg });
    });

    return result.sort((a, b) => a.hour.localeCompare(b.hour));
  }, [data]);

  const chartData = {
    labels: hourlyData.map(d => d.hour),
    datasets: [
      {
        label: 'Energy Usage (kW)',
        data: hourlyData.map(d => d.avgEnergy),
        backgroundColor: (context: any) => {
          const value = context.parsed.y;
          if (value > 80) return 'rgba(239, 68, 68, 0.8)';
          if (value > 60) return 'rgba(251, 191, 36, 0.8)';
          return 'rgba(34, 197, 94, 0.8)';
        },
        borderColor: (context: any) => {
          const value = context.parsed.y;
          if (value > 80) return 'rgb(239, 68, 68)';
          if (value > 60) return 'rgb(251, 191, 36)';
          return 'rgb(34, 197, 94)';
        },
        borderWidth: 2,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
      title: {
        display: true,
        text: `24-Hour Energy Consumption - ${zoneName}`,
        font: {
          size: 16,
          weight: 'bold' as const,
        },
        padding: {
          bottom: 20,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 13,
        },
        bodyFont: {
          size: 12,
        },
        callbacks: {
          label: function(context: any) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += context.parsed.y.toFixed(1) + ' kW';
            }
            return label;
          },
          afterLabel: function(context: any) {
            const value = context.parsed.y;
            if (value > 80) return '⚠️ High consumption';
            if (value > 60) return '⚠ Elevated';
            return '✓ Normal';
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: 45,
          minRotation: 45,
          font: {
            size: 10,
          },
        },
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          callback: function(value: any) {
            return value + ' kW';
          },
          font: {
            size: 11,
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <div className="h-80">
        <Bar data={chartData} options={options} />
      </div>
      <div className="mt-4 flex items-center justify-center space-x-6 text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span className="text-gray-600">Normal (&lt; 60 kW)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span className="text-gray-600">Elevated (60-80 kW)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded"></div>
          <span className="text-gray-600">High (&gt; 80 kW)</span>
        </div>
      </div>
    </div>
  );
};

export default EnergyChart;
