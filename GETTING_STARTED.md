# Getting Started - Smart Building Monitor

## You're All Set! 🎉

Your production-ready Smart Building Monitor dashboard is complete and ready to run.

---

## Quick Start (3 Commands)

```bash
# 1. Navigate to the project
cd smart-building-monitor

# 2. Start the development server
npm run dev

# 3. Open your browser to the URL shown (usually http://localhost:5174)
```

That's it! Your dashboard will be running with live sensor data updates.

---

## What's Included

### ✅ Complete Features
- **Real-time sensor simulation** (updates every 5 seconds)
- **5 building zones** (Lobby, Office A, Office B, Conference, Server Room)
- **3 metric cards** with status indicators (Temperature, Occupancy, Energy)
- **2 interactive charts** (Temperature trend, 24-hour energy consumption)
- **Anomaly detection** with severity-based alerts
- **Live/Pause toggle** for data streaming control
- **Fully responsive** design (mobile, tablet, desktop)
- **Production build** tested and ready

### 📦 Tech Stack
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS v4
- Chart.js + react-chartjs-2
- date-fns

### 📁 Project Structure
```
smart-building-monitor/
├── src/
│   ├── components/      # 6 React components
│   ├── services/        # Data simulation & anomaly detection
│   ├── types/           # TypeScript interfaces
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── README.md            # Full documentation
├── QUICK_START.md       # Quick reference guide
├── PROJECT_OVERVIEW.md  # Technical deep dive
└── package.json
```

---

## Key Commands

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Build optimized production bundle
npm run preview      # Preview production build locally

# Linting
npm run lint         # Check code quality
```

---

## How to Use the Dashboard

### 1. Select a Zone
Use the dropdown in the top-right to switch between different building zones:
- Floor 1 - Lobby (50 capacity)
- Floor 2 - Office A (100 capacity)
- Floor 3 - Office B (100 capacity)
- Floor 4 - Conference (75 capacity)
- Floor 5 - Server Room (10 capacity)

### 2. Monitor Live Data
The dashboard automatically updates every 5 seconds with new sensor readings.

### 3. Control Updates
Click the "Live/Pause" button to freeze or resume data updates.

### 4. Watch for Alerts
The alert banner at the top shows any detected anomalies:
- 🚨 High severity (red) - Critical issues
- ⚠️ Medium severity (yellow) - Warnings
- ℹ️ Low severity (blue) - Information

### 5. Analyze Trends
- **Temperature Chart**: Shows the last 5 hours of temperature data
- **Energy Chart**: Displays 24-hour energy consumption by hour

---

## Customization Tips

### Change Update Frequency
Edit [src/components/Dashboard.tsx](src/components/Dashboard.tsx) line 8:
```typescript
const UPDATE_INTERVAL = 5000; // Change to your preferred milliseconds
```

### Adjust Alert Thresholds
Edit [src/services/anomalyDetection.ts](src/services/anomalyDetection.ts) lines 4-20:
```typescript
const THRESHOLDS = {
  temperature: { warning: 25, critical: 27 },
  occupancy: { warningPercent: 0.8 },
  energy: { normalMax: 50 }
};
```

### Add New Zones
Edit [src/services/sensorSimulation.ts](src/services/sensorSimulation.ts) lines 6-12:
```typescript
export const ZONES: Zone[] = [
  { id: 'zone-6', name: 'Floor 6 - Lab', floor: 6, capacity: 30 },
  // ... existing zones
];
```

---

## Deployment

### Option 1: Vercel (Recommended - Free)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: Netlify (Free)
1. Run `npm run build`
2. Drag and drop the `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)

### Option 3: GitHub Pages
```bash
# Build
npm run build

# Deploy (requires gh-pages package)
npm install -D gh-pages
npx gh-pages -d dist
```

---

## For Your Job Application

### Talking Points
1. **Real-time Data Handling**: "I implemented a 5-second polling mechanism with state management for live updates"
2. **Anomaly Detection**: "The system uses multi-level thresholds with context-aware alerting for facility management"
3. **TypeScript**: "Type safety throughout the codebase prevents runtime errors"
4. **Responsive Design**: "Tailwind CSS ensures the dashboard works seamlessly on all devices"
5. **Production Ready**: "Clean architecture with separation of concerns and performance optimizations"

### Demo Flow
1. Start with Floor 5 (Server Room) - shows unique characteristics
2. Switch to Floor 2 (Office A) - show different patterns
3. Point out the live updates happening
4. Wait for an anomaly to trigger (or discuss how you'd handle real IoT data)
5. Show the charts and explain the visualizations
6. Discuss how you'd scale this (WebSockets, MQTT, backend API)

---

## Troubleshooting

**Port already in use?**
- Vite will automatically use the next available port
- Or specify: `npm run dev -- --port 3000`

**Build fails?**
- Run: `npm install` to ensure all dependencies are installed
- Clear cache: `npm cache clean --force`

**Charts not rendering?**
- Check browser console for errors
- Verify Chart.js dependencies are installed

**TypeScript errors?**
- Run: `npm run build` to see all type errors
- Most errors are caught at compile time

---

## Next Steps

### Short-term Enhancements
- [ ] Add CSV export for sensor data
- [ ] Implement dark mode
- [ ] Add more chart types (pie charts, gauges)
- [ ] Sound alerts for critical anomalies

### Medium-term
- [ ] Backend API with Express/FastAPI
- [ ] Database for historical data (PostgreSQL/TimescaleDB)
- [ ] User authentication
- [ ] Email/SMS notifications

### Long-term
- [ ] Connect to real IoT devices (MQTT/Modbus/BACnet)
- [ ] Machine learning for predictive maintenance
- [ ] Multi-building support
- [ ] Mobile app (React Native)

---

## Support Resources

- **Full Documentation**: See [README.md](README.md)
- **Technical Details**: See [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)
- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **Chart.js**: https://www.chartjs.org

---

**Good luck with your Disrupt-X application!** 🚀

If you have any questions or need to extend the project, all the code is well-documented and follows React/TypeScript best practices.
