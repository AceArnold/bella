// ============================================================
// app.js — Shared navigation, utilities, init
// ============================================================

function renderNav(activePage) {
  const pages = [
    { href: 'index.html',       label: 'Dashboard',    icon: '◉' },
    { href: 'sensor-data.html', label: 'Sensors',      icon: '◈' },
    { href: 'analysis.html',    label: 'Analysis',     icon: '◆' },
    { href: 'location.html',    label: 'Locations',    icon: '◎' },
    { href: 'alerts.html',      label: 'Alerts',       icon: '◇' },
    { href: 'about.html',       label: 'About',        icon: '◻' },
  ];

  const links = pages.map(p =>
    `<li><a href="${p.href}" class="${activePage === p.href ? 'active' : ''}">${p.icon} ${p.label}</a></li>`
  ).join('');

  const now = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return `
  <nav>
    <a class="nav-brand" href="index.html">
      <div class="logo-icon">🌊</div>
      <span>Aqua<em>Sense</em></span>
    </a>
    <ul class="nav-links">${links}</ul>
    <div class="nav-status">
      <div class="pulse-dot"></div>
      <span id="clock">${now}</span>
    </div>
  </nav>
  <div class="scan-overlay"></div>`;
}

function renderFooter() {
  return `
  <footer>
    <span>AquaSense © 2025 — Smart Water Monitoring Platform</span>
    <span>Data refreshed: <span id="last-refresh">${new Date().toLocaleTimeString()}</span></span>
  </footer>`;
}

// Live clock
function startClock() {
  setInterval(() => {
    const el = document.getElementById('clock');
    if (el) el.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }, 1000);
}

// Badge HTML helper
function badgeHTML(status) {
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return `<span class="badge badge-${status}">${label}</span>`;
}

// Confidence bar
function confBar(pct, color = 'var(--accent)') {
  return `
    <div style="display:flex;align-items:center;gap:8px;margin-top:4px;">
      <div style="flex:1;height:3px;background:var(--bg3);border-radius:2px;overflow:hidden;">
        <div style="width:${pct}%;height:100%;background:${color};border-radius:2px;"></div>
      </div>
      <span style="font-family:'Space Mono',monospace;font-size:0.7rem;color:var(--text2);">${pct}%</span>
    </div>`;
}

// Render mini sparkline SVG
function sparkline(values, color = 'var(--accent)') {
  if (!values || values.length < 2) return '';
  const w = 120, h = 36;
  const min = Math.min(...values), max = Math.max(...values);
  const range = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return `${x},${y}`;
  }).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" class="sparkline" xmlns="http://www.w3.org/2000/svg">
    <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

// pH color
function phColor(ph) {
  if (ph < 6.0) return 'var(--danger)';
  if (ph < 6.5 || ph > 8.5) return 'var(--warn)';
  return 'var(--safe)';
}

// DO color
function doColor(do_) {
  if (do_ < 4) return 'var(--danger)';
  if (do_ < 6) return 'var(--warn)';
  return 'var(--safe)';
}

// Turbidity color
function turbColor(t) {
  if (t > 100) return 'var(--danger)';
  if (t > 25) return 'var(--warn)';
  return 'var(--safe)';
}

// Nitrate color
function nitrateColor(n) {
  if (n > 20) return 'var(--danger)';
  if (n > 10) return 'var(--warn)';
  return 'var(--safe)';
}

document.addEventListener('DOMContentLoaded', startClock);
