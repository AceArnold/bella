// ============================================================
// data.js — Simulated sensor data for the platform
// ============================================================

const LOCATIONS = [
  { id: 'L001', name: 'Nyabugogo River', type: 'River', lat: -1.932, lng: 30.058 },
  { id: 'L002', name: 'Kigali Water Tank A', type: 'Water Tank', lat: -1.944, lng: 30.061 },
  { id: 'L003', name: 'Gisozi Lake', type: 'Lake', lat: -1.921, lng: 30.042 },
  { id: 'L004', name: 'Kimironko Borehole', type: 'Borehole', lat: -1.946, lng: 30.103 },
  { id: 'L005', name: 'Kanombe River', type: 'River', lat: -1.968, lng: 30.127 },
  { id: 'L006', name: 'Kicukiro Reservoir', type: 'Reservoir', lat: -1.978, lng: 30.073 },
];

const SENSOR_READINGS = [
  {
    id: 'S001', locationId: 'L001', locationName: 'Nyabugogo River',
    timestamp: '2025-07-14 08:32:15',
    ph: 6.1, turbidity: 78, temperature: 24.3, dissolvedOxygen: 5.2,
    nitrates: 18.4, chlorine: 0.1,
    status: 'unsafe',
    prediction: 'Agricultural Runoff',
    predictionConfidence: 87,
    notes: 'High nitrate levels and turbidity suggest fertiliser runoff from nearby farms.'
  },
  {
    id: 'S002', locationId: 'L002', locationName: 'Kigali Water Tank A',
    timestamp: '2025-07-14 08:30:00',
    ph: 7.4, turbidity: 2, temperature: 21.0, dissolvedOxygen: 8.9,
    nitrates: 2.1, chlorine: 0.8,
    status: 'safe',
    prediction: 'Treated Municipal Water',
    predictionConfidence: 96,
    notes: 'All parameters within safe limits. Chlorine levels indicate proper treatment.'
  },
  {
    id: 'S003', locationId: 'L003', locationName: 'Gisozi Lake',
    timestamp: '2025-07-14 08:28:44',
    ph: 7.8, turbidity: 12, temperature: 22.1, dissolvedOxygen: 7.1,
    nitrates: 5.3, chlorine: 0.0,
    status: 'safe',
    prediction: 'Natural Surface Water',
    predictionConfidence: 91,
    notes: 'Slight turbidity but within acceptable range. No significant contamination detected.'
  },
  {
    id: 'S004', locationId: 'L004', locationName: 'Kimironko Borehole',
    timestamp: '2025-07-14 08:25:10',
    ph: 6.8, turbidity: 5, temperature: 19.5, dissolvedOxygen: 9.2,
    nitrates: 9.7, chlorine: 0.0,
    status: 'pending',
    prediction: 'Possible Groundwater Seepage',
    predictionConfidence: 72,
    notes: 'Elevated nitrates approaching threshold. Further testing recommended.'
  },
  {
    id: 'S005', locationId: 'L005', locationName: 'Kanombe River',
    timestamp: '2025-07-14 08:20:05',
    ph: 5.4, turbidity: 145, temperature: 26.7, dissolvedOxygen: 3.1,
    nitrates: 34.2, chlorine: 0.0,
    status: 'unsafe',
    prediction: 'Industrial/Urban Discharge',
    predictionConfidence: 93,
    notes: 'Very high turbidity and extremely low dissolved oxygen. Acidic pH and high nitrates indicate industrial or sewage discharge.'
  },
  {
    id: 'S006', locationId: 'L006', locationName: 'Kicukiro Reservoir',
    timestamp: '2025-07-14 08:18:30',
    ph: 7.2, turbidity: 8, temperature: 20.8, dissolvedOxygen: 7.8,
    nitrates: 3.4, chlorine: 0.5,
    status: 'safe',
    prediction: 'Treated Reservoir Water',
    predictionConfidence: 94,
    notes: 'Good water quality. Parameters are stable and within WHO safe drinking water guidelines.'
  }
];

const HISTORICAL_DATA = {
  'L001': {
    ph:        [6.8, 6.5, 6.3, 6.4, 6.2, 6.1, 6.0, 6.1],
    turbidity: [42,  55,  61,  70,  72,  78,  81,  78],
    oxygen:    [7.1, 6.8, 6.2, 5.9, 5.5, 5.2, 5.0, 5.2],
    days:      ['Mon','Tue','Wed','Thu','Fri','Sat','Sun','Now']
  },
  'L002': {
    ph:        [7.3, 7.4, 7.4, 7.3, 7.5, 7.4, 7.4, 7.4],
    turbidity: [1,   2,   2,   1,   3,   2,   2,   2],
    oxygen:    [8.8, 8.9, 9.0, 8.8, 9.1, 8.9, 9.0, 8.9],
    days:      ['Mon','Tue','Wed','Thu','Fri','Sat','Sun','Now']
  },
  'L005': {
    ph:        [6.8, 6.4, 6.0, 5.8, 5.6, 5.5, 5.4, 5.4],
    turbidity: [68,  85,  100, 115, 132, 140, 143, 145],
    oxygen:    [6.2, 5.5, 4.8, 4.2, 3.8, 3.3, 3.1, 3.1],
    days:      ['Mon','Tue','Wed','Thu','Fri','Sat','Sun','Now']
  }
};

const ALERTS = [
  {
    id: 'A001', level: 'danger',
    title: 'Critical Contamination Detected',
    location: 'Kanombe River', locationId: 'L005',
    message: 'Dissolved oxygen dropped to 3.1 mg/L. pH at 5.4. Immediate investigation required.',
    timestamp: '2025-07-14 08:20:05',
    metric: 'DO: 3.1 mg/L | pH: 5.4 | Turbidity: 145 NTU'
  },
  {
    id: 'A002', level: 'danger',
    title: 'Agricultural Runoff — High Nitrates',
    location: 'Nyabugogo River', locationId: 'L001',
    message: 'Nitrate concentration at 18.4 mg/L, exceeding safe threshold of 10 mg/L.',
    timestamp: '2025-07-14 08:32:15',
    metric: 'NO₃: 18.4 mg/L (Safe: <10)'
  },
  {
    id: 'A003', level: 'warn',
    title: 'Nitrate Levels Approaching Threshold',
    location: 'Kimironko Borehole', locationId: 'L004',
    message: 'Nitrates at 9.7 mg/L (threshold: 10 mg/L). Monitor closely.',
    timestamp: '2025-07-14 08:25:10',
    metric: 'NO₃: 9.7 mg/L'
  },
  {
    id: 'A004', level: 'info',
    title: 'Scheduled Sensor Calibration',
    location: 'Gisozi Lake', locationId: 'L003',
    message: 'Sensor S003 due for calibration in 3 days.',
    timestamp: '2025-07-14 07:00:00',
    metric: 'Next calibration: 2025-07-17'
  },
  {
    id: 'A005', level: 'info',
    title: 'All Systems Nominal',
    location: 'Kigali Water Tank A', locationId: 'L002',
    message: 'Water quality parameters stable for 7 consecutive days.',
    timestamp: '2025-07-14 06:00:00',
    metric: 'Uptime: 99.8%'
  },
  {
    id: 'A006', level: 'warn',
    title: 'Temperature Spike Detected',
    location: 'Kanombe River', locationId: 'L005',
    message: 'Temperature reached 26.7°C, above normal seasonal range.',
    timestamp: '2025-07-14 08:20:05',
    metric: 'Temp: 26.7°C (Normal: <24°C)'
  }
];

// Utility: get status color css var
function statusColor(status) {
  if (status === 'safe') return 'var(--safe)';
  if (status === 'unsafe') return 'var(--danger)';
  return 'var(--pending)';
}

// Utility: format timestamp
function fmtTime(ts) {
  return ts.split(' ')[1].substring(0, 5);
}

// Summary stats
const SUMMARY = {
  totalSensors: SENSOR_READINGS.length,
  safeSensors:  SENSOR_READINGS.filter(s => s.status === 'safe').length,
  unsafeSensors: SENSOR_READINGS.filter(s => s.status === 'unsafe').length,
  pendingSensors: SENSOR_READINGS.filter(s => s.status === 'pending').length,
  activeAlerts: ALERTS.filter(a => a.level === 'danger' || a.level === 'warn').length,
};
