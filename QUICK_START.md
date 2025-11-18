# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
cd smart-building-monitor
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The dashboard will be available at: **http://localhost:5173** (or next available port)

### 3. Open in Browser
Navigate to the URL shown in the terminal and start exploring!

---

## What You'll See

### Dashboard Features
- **Live Updates**: Data refreshes every 5 seconds automatically
- **3 Metric Cards**: Temperature, Occupancy, and Energy Usage
- **2 Charts**: Temperature trend and 24-hour energy consumption
- **Alert System**: Real-time anomaly detection and notifications
- **5 Building Zones**: Switch between different areas of the building

### Interaction Tips
1. **Switch Zones**: Use the dropdown menu to select different building zones
2. **Pause/Resume**: Click the Live/Pause button to freeze or resume updates
3. **Watch for Alerts**: The alert banner shows any detected anomalies
4. **Hover Charts**: Hover over chart points to see detailed values

---

## Building for Production

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

Production files will be in the `dist/` folder.

---

## Customization Quick Tips

### Change Update Frequency
Edit `src/components/Dashboard.tsx` line 8:
```typescript
const UPDATE_INTERVAL = 5000; // Change to your preferred milliseconds
```

### Adjust Alert Thresholds
Edit `src/services/anomalyDetection.ts` lines 4-16

### Add More Zones
Edit `src/services/sensorSimulation.ts` lines 6-12

---

## Troubleshooting

**Port already in use?**
- Vite will automatically try the next available port
- Or specify a port: `npm run dev -- --port 3000`

**Charts not showing?**
- Make sure all dependencies installed: `npm install`
- Clear browser cache and reload

**TypeScript errors?**
- Run: `npm run build` to check for type errors

---

## Portfolio Tips

When presenting this project:

1. **Highlight Real-Time Updates**: Show the live data streaming every 5 seconds
2. **Demonstrate Anomaly Detection**: Wait for or force an anomaly to trigger alerts
3. **Show Responsiveness**: Resize browser window to show mobile/tablet/desktop views
4. **Explain Architecture**: Walk through the component structure and services
5. **Discuss Scalability**: How you'd connect this to real IoT sensors (MQTT, WebSockets)

---

## Next Steps

- Deploy to Vercel/Netlify for live demo
- Add user authentication
- Connect to real IoT devices via MQTT or WebSocket
- Add data export functionality (CSV, PDF reports)
- Implement historical data storage with backend API
- Add more zone types and sensor categories

---

**Ready to impress Disrupt-X!** 🚀
