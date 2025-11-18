import React from 'react';
import type { Zone } from '../types';

interface ZoneSelectorProps {
  zones: Zone[];
  selectedZoneId: string;
  onZoneChange: (zoneId: string) => void;
}

const ZoneSelector: React.FC<ZoneSelectorProps> = ({ zones, selectedZoneId, onZoneChange }) => {
  return (
    <div className="flex items-center space-x-3">
      <label htmlFor="zone-select" className="text-sm font-medium text-gray-700 whitespace-nowrap">
        Select Zone:
      </label>
      <select
        id="zone-select"
        value={selectedZoneId}
        onChange={(e) => onZoneChange(e.target.value)}
        className="block w-full md:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 rounded-lg bg-white shadow-sm transition-all hover:border-gray-400"
      >
        {zones.map((zone) => (
          <option key={zone.id} value={zone.id}>
            {zone.name} (Capacity: {zone.capacity})
          </option>
        ))}
      </select>
    </div>
  );
};

export default ZoneSelector;
