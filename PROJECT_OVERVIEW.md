# Smart Building Monitor - Project Overview

## Project Summary

A production-ready IoT dashboard built specifically to demonstrate expertise in smart building and facility management for your Disrupt-X job application. This project showcases real-time data visualization, anomaly detection, and professional React/TypeScript development.

---

## Key Technical Achievements

### 1. Real-Time Data Simulation
- **Realistic sensor patterns** with time-of-day variations
- **Zone-specific characteristics** (server rooms, lobbies, offices)
- **Intelligent anomalies** with configurable probability
- **24-hour historical data** with rolling window storage

### 2. Anomaly Detection System
- **Multi-level thresholds** (warning, critical, normal)
- **Context-aware alerts** with actionable messages
- **Severity classification** for prioritization
- **Real-time monitoring** with 5-second updates

### 3. Data Visualization
- **Chart.js integration** with custom configurations
- **Responsive charts** that adapt to screen size
- **Color-coded indicators** for quick status assessment
- **Interactive tooltips** with detailed information

### 4. Professional Architecture
- **TypeScript type safety** throughout the codebase
- **Separation of concerns** (components, services, types)
- **Reusable components** following React best practices
- **Performance optimizations** with hooks and memoization

---

## Files & Structure

### Components (`src/components/`)
```
Dashboard.tsx         - Main container with state management (180 lines)
MetricCard.tsx        - Reusable metric display with status (70 lines)
TemperatureChart.tsx  - Line chart for temperature trends (150 lines)
EnergyChart.tsx       - Bar chart for energy consumption (170 lines)
AlertBanner.tsx       - Alert display with severity levels (90 lines)
ZoneSelector.tsx      - Zone selection dropdown (30 lines)
```

### Services (`src/services/`)
```
sensorSimulation.ts   - Realistic sensor data generation (220 lines)
  - generateSensorData(): Creates realistic sensor readings
  - getHistoricalData(): Retrieves time-series data
  - ZONES: Building zone configurations

anomalyDetection.ts   - Anomaly detection algorithms (180 lines)
  - detectAnomalies(): Identifies abnormal readings
  - getMetricStatus(): Determines metric health
  - calculateTrend(): Computes trend indicators
```

### Types (`src/types/`)
```
index.ts              - TypeScript interfaces (50 lines)
  - SensorData, Zone, Anomaly, HistoricalData
  - MetricCardProps, ChartDataPoint
```

---

## Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                     Dashboard Component                  │
│  - Manages state (zone, data, anomalies, isLive)        │
│  - Orchestrates 5-second update cycle                   │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│              Sensor Simulation Service                   │
│  - generateSensorData(zoneId)                           │
│  - Returns: temperature, occupancy, energy              │
│  - Stores in historical data map                        │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│           Anomaly Detection Service                      │
│  - detectAnomalies(sensorData, zone)                    │
│  - Compares values against thresholds                   │
│  - Returns: array of Anomaly objects                    │
└─────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────┐
│                   UI Components                          │
│  - MetricCard: Display current values                   │
│  - Charts: Visualize trends                             │
│  - AlertBanner: Show anomalies                          │
└─────────────────────────────────────────────────────────┘
```

---

## Simulation Logic

### Temperature
- Base: 22°C (optimal)
- Daily pattern: ±1.5°C sine wave based on time of day
- Random variance: ±2°C
- Server room offset: -4°C (cooler)
- Anomaly spikes: 5% chance of +3°C

### Occupancy
- Peak hours: 9-11 AM, 2-4 PM (60-90% capacity)
- Off-peak: 20-50% capacity
- Lobby multiplier: 0.4x (less dense)
- Server room: Fixed at 10%

### Energy Usage
- Base load: 20 kW
- Per-person load: 0.15 kW
- HVAC factor: 0.05 kW per degree from optimal
- Server room multiplier: 5x (high consumption)
- Anomaly spikes: 3% chance of +20-30%

---

## Anomaly Thresholds

| Metric      | Warning        | Critical       |
|-------------|----------------|----------------|
| Temperature | ≥25°C / ≤18°C  | ≥27°C / ≤16°C  |
| Occupancy   | ≥80% capacity  | ≥95% capacity  |
| Energy      | ≥75 kW         | ≥100 kW        |

---

## Technical Highlights for Interview

### 1. State Management
- Uses `useState` for local state
- `useEffect` for lifecycle and intervals
- `useCallback` to prevent unnecessary re-renders
- Proper cleanup of intervals on unmount

### 2. Performance Optimizations
- Memoized historical data retrieval
- Debounced chart updates
- Conditional rendering based on data availability
- Efficient array operations (slice, map, filter)

### 3. TypeScript Benefits
- Compile-time type checking prevents bugs
- IntelliSense for better developer experience
- Self-documenting code with interfaces
- Refactoring safety

### 4. Responsive Design
- Mobile-first Tailwind classes
- Grid layouts that adapt to screen size
- Readable on devices from 320px to 4K
- Touch-friendly controls for mobile

### 5. Production Readiness
- Error boundaries (can be added)
- Loading states
- Proper null checks
- Clean, maintainable code structure

---

## Scalability Considerations

### To Connect Real IoT Devices:

1. **Replace Simulation with Real Data**
```typescript
// Instead of generateSensorData()
const fetchRealSensorData = async (zoneId: string) => {
  const response = await fetch(`/api/sensors/${zoneId}`);
  return response.json();
};
```

2. **Add WebSocket for Real-Time Updates**
```typescript
useEffect(() => {
  const ws = new WebSocket('ws://iot-server.com/sensors');
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    setCurrentData(data);
  };
  return () => ws.close();
}, []);
```

3. **Implement Backend API**
- Node.js/Express or Python/FastAPI
- Database: PostgreSQL/TimescaleDB for time-series
- MQTT broker for IoT device communication
- Redis for caching and pub/sub

4. **Add Authentication**
- JWT tokens for API access
- Role-based access control (admin, viewer)
- SSO integration for enterprise

---

## Interview Talking Points

### When discussing this project:

1. **Problem Solving**: "I built a realistic sensor simulation that accounts for time-of-day patterns, zone-specific behaviors, and natural variance"

2. **Anomaly Detection**: "The system uses multi-level thresholds with context-aware alerting - critical for facility management where false positives are costly"

3. **Real-Time Updates**: "I implemented a 5-second polling mechanism with pause/resume control, but in production I'd use WebSockets for true push-based updates"

4. **Data Visualization**: "I chose Chart.js for its flexibility and used color-coding to help facility managers quickly identify issues"

5. **Scalability**: "The architecture is designed to easily swap the simulation layer with real IoT data from MQTT, Modbus, or BACnet protocols"

6. **TypeScript**: "Type safety catches bugs at compile time - critical when dealing with sensor data where unit mismatches could cause real problems"

---

## Potential Enhancements

### Short-term (1-2 days)
- [ ] Add CSV export for reports
- [ ] Implement dark mode toggle
- [ ] Add more chart types (pie chart for energy distribution)
- [ ] Create alert notification sound/badge

### Medium-term (1 week)
- [ ] Backend API with Express/FastAPI
- [ ] PostgreSQL database for historical data
- [ ] User authentication and roles
- [ ] Email/SMS alert notifications

### Long-term (2-4 weeks)
- [ ] Machine learning for predictive maintenance
- [ ] Multi-building support
- [ ] Mobile app (React Native)
- [ ] Integration with BMS (Building Management Systems)

---

## Deployment Options

### Quick Deploy (Free)
1. **Vercel**: `vercel deploy` (automatic with GitHub)
2. **Netlify**: Drag and drop `dist/` folder
3. **GitHub Pages**: `npm run build && gh-pages -d dist`

### Production Deploy
1. **AWS**: S3 + CloudFront for static hosting
2. **Docker**: Containerize with Nginx
3. **Kubernetes**: For enterprise-scale deployments

---

## Testing Strategy

### Manual Testing Checklist
- [x] All zones load correctly
- [x] Data updates every 5 seconds when live
- [x] Pause button stops updates
- [x] Charts render with historical data
- [x] Alerts appear when thresholds exceeded
- [x] Responsive on mobile/tablet/desktop
- [x] No console errors

### Automated Testing (Future)
```bash
# Unit tests with Vitest
npm install -D vitest @testing-library/react

# E2E tests with Playwright
npm install -D @playwright/test
```

---

## Resources Used

- React Documentation: https://react.dev
- Chart.js Docs: https://www.chartjs.org
- Tailwind CSS: https://tailwindcss.com
- TypeScript Handbook: https://www.typescriptlang.org/docs
- date-fns: https://date-fns.org

---

**Built with attention to detail and production-ready code quality.**

Good luck with your Disrupt-X application! 🚀
