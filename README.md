# Smart Building Monitor Dashboard

A professional, production-ready IoT dashboard for smart building and facility management, built with React, TypeScript, and Vite.

![Dashboard Preview](https://img.shields.io/badge/status-production--ready-success)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Vite](https://img.shields.io/badge/Vite-Latest-purple)

## Features

### Real-Time Monitoring
- **Live sensor data simulation** updating every 5 seconds
- **Multi-zone support** with 5 configurable building zones
- **Live/Pause toggle** for data streaming control
- **Automatic historical data tracking** (24-hour rolling window)

### Dashboard Components
- **3 Metric Cards**
  - Temperature monitoring with status indicators
  - Occupancy tracking with capacity percentages
  - Energy usage with trend analysis
- **2 Interactive Charts**
  - Temperature trend line chart (5-hour window)
  - 24-hour energy consumption bar chart with color-coded thresholds
- **Alert System**
  - Real-time anomaly detection
  - Severity-based categorization (high/medium/low)
  - Contextual alert messages with threshold information

### Anomaly Detection
- **Temperature alerts** (critical: ≥27°C, warning: ≥25°C, low: ≤18°C)
- **Occupancy alerts** (critical: ≥95%, warning: ≥80%)
- **Energy usage alerts** with dynamic threshold calculations
- **Intelligent detection** based on zone-specific parameters

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript 5
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Chart.js + react-chartjs-2
- **Date Handling**: date-fns
- **State Management**: React Hooks (useState, useEffect, useCallback)

## Project Structure

```
smart-building-monitor/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Main dashboard container
│   │   ├── MetricCard.tsx         # Reusable metric display card
│   │   ├── TemperatureChart.tsx   # Line chart for temperature
│   │   ├── EnergyChart.tsx        # Bar chart for energy usage
│   │   ├── AlertBanner.tsx        # Alert/anomaly display
│   │   └── ZoneSelector.tsx       # Zone selection dropdown
│   ├── services/
│   │   ├── sensorSimulation.ts    # Realistic sensor data generation
│   │   └── anomalyDetection.ts    # Anomaly detection algorithms
│   ├── types/
│   │   └── index.ts               # TypeScript type definitions
│   ├── App.tsx                    # App entry point
│   ├── main.tsx                   # React DOM render
│   └── index.css                  # Global styles (Tailwind)
├── public/                        # Static assets
├── tailwind.config.js             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
├── vite.config.ts                 # Vite configuration
└── package.json                   # Dependencies
```

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage

1. **Select a Zone**: Use the dropdown to switch between different building zones
2. **Monitor Live Data**: Watch real-time updates every 5 seconds
3. **Pause/Resume**: Use the Live/Pause toggle to freeze or resume data updates
4. **Review Alerts**: Check the alert banner for any detected anomalies
5. **Analyze Trends**: Review the temperature and energy charts for patterns

## Building Zones

The dashboard simulates 5 different zones:

1. **Floor 1 - Lobby** (50 capacity)
2. **Floor 2 - Office A** (100 capacity)
3. **Floor 3 - Office B** (100 capacity)
4. **Floor 4 - Conference** (75 capacity)
5. **Floor 5 - Server Room** (10 capacity)

Each zone has unique characteristics:
- Different occupancy patterns
- Zone-specific temperature ranges
- Varying energy consumption profiles

## Sensor Simulation

The simulation includes realistic patterns:
- **Time-based variations** (daily temperature cycles, peak business hours)
- **Zone-specific behavior** (server rooms run cooler, lobbies have lower occupancy)
- **Random variance** to simulate real-world sensor noise
- **Occasional anomalies** (5% chance of temperature spikes, 3% chance of energy spikes)

## Key Features for Portfolio

- ✅ **Production-ready code** with TypeScript type safety
- ✅ **Responsive design** that works on mobile, tablet, and desktop
- ✅ **Professional UI/UX** with Tailwind CSS
- ✅ **Real-time data updates** with React hooks
- ✅ **Complex state management** for live data streaming
- ✅ **Data visualization** with Chart.js
- ✅ **Anomaly detection algorithms** for facility management
- ✅ **Clean architecture** with separation of concerns
- ✅ **Reusable components** following React best practices
- ✅ **Performance optimized** with useCallback and proper re-render management

## Customization

### Adjust Update Interval
Edit `UPDATE_INTERVAL` in [src/components/Dashboard.tsx](src/components/Dashboard.tsx:8):
```typescript
const UPDATE_INTERVAL = 5000; // milliseconds
```

### Modify Thresholds
Edit threshold values in [src/services/anomalyDetection.ts](src/services/anomalyDetection.ts:4):
```typescript
const THRESHOLDS = {
  temperature: { warning: 25, critical: 27 },
  occupancy: { warningPercent: 0.8, criticalPercent: 0.95 },
  energy: { normalMax: 50 }
};
```

### Add New Zones
Add zones in [src/services/sensorSimulation.ts](src/services/sensorSimulation.ts:6):
```typescript
export const ZONES: Zone[] = [
  { id: 'zone-6', name: 'Floor 6 - Lab', floor: 6, capacity: 30 }
];
```

## Performance Considerations

- **Efficient re-renders**: Uses React.memo and useCallback where appropriate
- **Optimized data storage**: Maintains only 24 hours of historical data
- **Lazy chart updates**: Charts update only when data changes
- **Debounced state updates**: Prevents excessive re-renders

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - feel free to use this project for your portfolio or job applications.

## Author

Built as a portfolio demonstration for IoT and facility management expertise.

---

**Perfect for showcasing:**
- React & TypeScript proficiency
- Real-time data handling
- IoT/sensor simulation
- Data visualization skills
- Clean code architecture
- Facility management domain knowledge.
