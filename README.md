# 🌊 AquaSense — Smart Water Monitoring & Source Prediction Platform

A static web-based prototype simulating a real-world IoT water quality monitoring system.

## 🚀 Getting Started

Open `index.html` in any browser — no server or build tools required.

## 📁 File Structure

```
water-monitoring/
├── index.html          # Dashboard (Home)
├── sensor-data.html    # Raw sensor readings + live simulation
├── analysis.html       # Contamination prediction & classification
├── location.html       # Per-location details + 7-day history
├── alerts.html         # Alerts & recommended actions
├── about.html          # System documentation
├── css/
│   └── style.css       # Shared design system
├── js/
│   ├── data.js         # Simulated sensor data (6 locations)
│   └── app.js          # Shared utilities & navigation
└── README.md
```

## 🎯 Features

- **Dashboard** — Overview stats, location status, recent alerts
- **Sensor Data** — Filterable table with live-simulated readings (updates every 8s)
- **Analysis** — WHO-guided classification + contamination source prediction with confidence scores
- **Locations** — Click any water body for full parameter detail and 7-day trend charts
- **Alerts** — Severity-filtered alert list with recommended field actions
- **About** — Full system documentation and prediction logic tables

## 🧠 Prediction Logic

| Source | Key Indicators |
|--------|---------------|
| Agricultural Runoff | NO₃ > 10 mg/L, pH < 6.5 |
| Industrial Discharge | DO < 4 mg/L, pH < 6.0, Turbidity > 100 |
| Treated Municipal | Cl = 0.2–1.0, Turbidity < 5 |
| Natural Surface Water | All parameters within normal ranges |
| Groundwater Seepage | Low turbidity, slightly elevated nitrates |

## 🔮 Future Extensions

- Real IoT sensor integration via MQTT
- Firebase/Node.js backend
- Machine learning prediction models
- GIS mapping
- Mobile push alerts

---
Built with HTML, CSS, and Vanilla JavaScript. No frameworks or dependencies.
