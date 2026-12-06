// ThermoGuard AI - Hyperlocal Heat-Stress Early Warning System
// Core Interactive Application Logic (SIH 2026 - SW-PS-51)

let currentCityKey = "delhi";
let currentWard = null;
let currentHourIndex = 4; // Default 14:00 (Peak heat)
let map = null;
let wardLayers = [];
let forecastChart = null;
let currentMapMode = "hhri"; // 'hhri', 'lst', 'wbgt', 'ndvi', 'sovi'
let autoDispatchInterval = null;

document.addEventListener("DOMContentLoaded", () => {
  initMap();
  loadCity(currentCityKey);
  initForecastChart();
  initEventListeners();
  updateLiveTimestamp();
  setInterval(updateLiveTimestamp, 1000);
});

// 1. Initialize Map
function initMap() {
  const city = CITIES_DATA[currentCityKey];
  map = L.map('map', {
    zoomControl: true,
    attributionControl: false
  }).setView(city.center, city.zoom);

  // High performance dark matter carto tile layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 18,
    subdomains: 'abcd',
  }).addTo(map);
}

// 2. Load City Data & Render Wards
function loadCity(cityKey) {
  currentCityKey = cityKey;
  const city = CITIES_DATA[cityKey];

  document.getElementById("city-name-display").textContent = city.name;
  document.getElementById("ambient-temp-display").textContent = `${city.ambientTemp}°C`;
  document.getElementById("ambient-humidity-display").textContent = `${city.ambientHumidity}%`;
  document.getElementById("base-lst-display").textContent = `${city.baseLST}°C`;

  // Pan map
  map.setView(city.center, city.zoom);

  // Clear existing polygons
  wardLayers.forEach(l => map.removeLayer(l));
  wardLayers = [];

  // Populate Wards List UI
  const wardListContainer = document.getElementById("ward-list-container");
  wardListContainer.innerHTML = "";

  city.wards.forEach((ward, index) => {
    // Determine polygon color based on current map mode
    let color = getWardColorByMode(ward, currentMapMode);

    const polygon = L.polygon(ward.polygon, {
      color: color,
      fillColor: color,
      fillOpacity: 0.55,
      weight: 2
    }).addTo(map);

    // Marker Icon
    const customIcon = L.divIcon({
      className: 'custom-div-icon',
      html: `<div style="background-color:${ward.riskColor}; color:#fff; font-size:10px; font-weight:bold; padding:2px 6px; border-radius:12px; border:1px solid #fff; box-shadow:0 0 10px ${ward.riskColor};">${ward.hhriScore}</div>`,
      iconSize: [36, 20],
      iconAnchor: [18, 10]
    });

    const marker = L.marker(ward.coordinates, { icon: customIcon }).addTo(map);
    
    // Popup on hover
    polygon.bindTooltip(`
      <div class="p-1">
        <div class="font-bold text-sm text-white">${ward.name}</div>
        <div class="text-xs text-orange-400 font-mono mt-1">Temp: ${ward.temp}°C | WBGT: ${ward.wbgt}°C</div>
        <div class="text-xs text-red-400 font-mono">Heat Risk (HHRI): ${ward.hhriScore} (${ward.riskLevel})</div>
        <div class="text-xs text-gray-300 mt-1">Pop at Risk: ${ward.outdoorWorkers.toLocaleString()} outdoor workers</div>
      </div>
    `, { sticky: true, className: 'dark-tooltip' });

    polygon.on('click', () => selectWard(ward));
    marker.on('click', () => selectWard(ward));

    wardLayers.push(polygon);
    wardLayers.push(marker);

    // Add Ward Card in sidebar
    const wardCard = document.createElement("div");
    wardCard.className = `p-3 rounded-lg border transition-all cursor-pointer hover:border-orange-500 ${index === 0 ? 'border-red-500 bg-red-950/30' : 'border-gray-800 bg-gray-900/60'}`;
    wardCard.id = `ward-card-${ward.id}`;
    wardCard.innerHTML = `
      <div class="flex justify-between items-start">
        <div>
          <div class="font-semibold text-sm text-gray-100">${ward.name}</div>
          <div class="text-xs text-gray-400 mt-0.5">${ward.type}</div>
        </div>
        <span class="px-2 py-0.5 rounded text-xs font-bold font-mono" style="background:${ward.riskColor}22; color:${ward.riskColor}; border:1px solid ${ward.riskColor}44">
          HHRI ${ward.hhriScore}
        </span>
      </div>
      <div class="grid grid-cols-3 gap-2 mt-2 pt-2 border-t border-gray-800 text-xs">
        <div><span class="text-gray-400">Temp:</span> <span class="font-mono text-white font-medium">${ward.temp}°C</span></div>
        <div><span class="text-gray-400">WBGT:</span> <span class="font-mono text-orange-400 font-medium">${ward.wbgt}°C</span></div>
        <div><span class="text-gray-400">UHI:</span> <span class="font-mono text-red-400 font-medium">${ward.uhiAnomaly}</span></div>
      </div>
    `;
    wardCard.addEventListener("click", () => selectWard(ward));
    wardListContainer.appendChild(wardCard);
  });

  // Select first ward by default
  selectWard(city.wards[0]);
  renderHospitals(city.hospitals);
  renderResources(city.emergencyResources);
  updateForecastChart(city.hourlyForecast);
}

// 3. Dynamic Color Generator by Layer Mode
function getWardColorByMode(ward, mode) {
  if (mode === "hhri") return ward.riskColor;
  if (mode === "lst") {
    if (ward.lst > 48) return "#ef4444";
    if (ward.lst > 45) return "#f97316";
    return "#eab308";
  }
  if (mode === "wbgt") {
    if (ward.wbgt > 32) return "#dc2626";
    if (ward.wbgt > 30) return "#ea580c";
    return "#ca8a04";
  }
  if (mode === "ndvi") {
    if (ward.ndvi < 0.15) return "#b91c1c"; // barren/concrete
    if (ward.ndvi < 0.30) return "#d97706";
    return "#15803d"; // green
  }
  if (mode === "sovi") {
    if (ward.soviScore > 0.8) return "#991b1b";
    if (ward.soviScore > 0.5) return "#c2410c";
    return "#15803d";
  }
  return ward.riskColor;
}

// 4. Select and Inspect Ward
function selectWard(ward) {
  currentWard = ward;

  // Highlight selected card
  document.querySelectorAll("[id^='ward-card-']").forEach(c => {
    c.classList.remove("border-orange-500", "bg-orange-950/40");
  });
  const activeCard = document.getElementById(`ward-card-${ward.id}`);
  if (activeCard) {
    activeCard.classList.add("border-orange-500", "bg-orange-950/40");
  }

  // Update Ward Inspector Panel
  document.getElementById("inspect-ward-name").textContent = ward.name;
  document.getElementById("inspect-ward-type").textContent = ward.type;
  document.getElementById("inspect-hhri-badge").textContent = `HHRI: ${ward.hhriScore} (${ward.riskLevel})`;
  document.getElementById("inspect-hhri-badge").style.backgroundColor = `${ward.riskColor}22`;
  document.getElementById("inspect-hhri-badge").style.borderColor = `${ward.riskColor}`;
  document.getElementById("inspect-hhri-badge").style.color = ward.riskColor;

  document.getElementById("inspect-temp").textContent = `${ward.temp}°C`;
  document.getElementById("inspect-lst").textContent = `${ward.lst}°C`;
  document.getElementById("inspect-wbgt").textContent = `${ward.wbgt}°C`;
  document.getElementById("inspect-utci").textContent = `${ward.utci}°C`;
  document.getElementById("inspect-heatindex").textContent = `${ward.heatIndex}°C`;
  document.getElementById("inspect-uhi").textContent = ward.uhiAnomaly;
  document.getElementById("inspect-ndvi").textContent = ward.ndvi;
  document.getElementById("inspect-albedo").textContent = ward.albedo;

  document.getElementById("inspect-population").textContent = ward.population.toLocaleString();
  document.getElementById("inspect-workers").textContent = ward.outdoorWorkers.toLocaleString();
  document.getElementById("inspect-slum").textContent = ward.slumDensity;
  document.getElementById("inspect-window").textContent = ward.dangerousWindow;
  document.getElementById("inspect-status").textContent = ward.status;

  // Target Ward in Alert Modal
  const alertTargetInput = document.getElementById("alert-target-ward");
  if (alertTargetInput) {
    alertTargetInput.value = ward.name;
  }
}

// 5. Initialize Forecast Chart (Chart.js)
function initForecastChart() {
  const ctx = document.getElementById('forecastChart').getContext('2d');
  
  forecastChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [
        {
          label: 'Dry-Bulb Ambient Temp (°C)',
          data: [],
          borderColor: '#f97316',
          backgroundColor: 'rgba(249, 115, 22, 0.15)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointBackgroundColor: '#f97316',
          pointRadius: 4
        },
        {
          label: 'Wet Bulb Globe Temp WBGT (°C)',
          data: [],
          borderColor: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.15)',
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          borderDash: [5, 5],
          pointBackgroundColor: '#ef4444',
          pointRadius: 4
        },
        {
          label: 'Critical Threshold (WBGT 32°C)',
          data: [],
          borderColor: '#dc2626',
          borderWidth: 1.5,
          borderDash: [3, 3],
          pointRadius: 0,
          fill: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          labels: {
            color: '#9ca3af',
            font: { family: 'Plus Jakarta Sans', size: 11 }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(17, 24, 39, 0.95)',
          titleColor: '#fff',
          bodyColor: '#e5e7eb',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: 1,
          padding: 10
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#9ca3af', font: { family: 'JetBrains Mono', size: 10 } }
        },
        y: {
          min: 20,
          max: 50,
          grid: { color: 'rgba(255, 255, 255, 0.05)' },
          ticks: { color: '#9ca3af', font: { family: 'JetBrains Mono', size: 10 } }
        }
      }
    }
  });
}

function updateForecastChart(forecastData) {
  if (!forecastChart) return;
  forecastChart.data.labels = forecastData.map(d => d.hour);
  forecastChart.data.datasets[0].data = forecastData.map(d => d.temp);
  forecastChart.data.datasets[1].data = forecastData.map(d => d.wbgt);
  forecastChart.data.datasets[2].data = forecastData.map(() => 32.0); // 32°C critical line
  forecastChart.update();
}

// 6. Render Hospitals & Resources
function renderHospitals(hospitals) {
  const container = document.getElementById("hospitals-container");
  container.innerHTML = "";
  hospitals.forEach(h => {
    const percent = Math.round((h.bedsOccupied / h.bedsTotal) * 100);
    const badgeColor = percent > 80 ? 'text-red-400 bg-red-950/60 border-red-800' : 'text-yellow-400 bg-yellow-950/60 border-yellow-800';
    const barColor = percent > 80 ? 'bg-red-500' : 'bg-yellow-500';

    const card = document.createElement("div");
    card.className = "p-3 rounded-lg bg-gray-900/70 border border-gray-800";
    card.innerHTML = `
      <div class="flex justify-between items-start">
        <div>
          <div class="font-semibold text-sm text-gray-100">${h.name}</div>
          <div class="text-xs text-gray-400">Serving: ${h.wardsServed}</div>
        </div>
        <span class="px-2 py-0.5 rounded text-xs font-mono font-bold border ${badgeColor}">
          ${h.status}
        </span>
      </div>
      <div class="mt-2">
        <div class="flex justify-between text-xs text-gray-300 mb-1">
          <span>Heatstroke Bed Load:</span>
          <span class="font-mono font-bold">${h.bedsOccupied} / ${h.bedsTotal} (${percent}%)</span>
        </div>
        <div class="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
          <div class="${barColor} h-2 rounded-full" style="width: ${percent}%"></div>
        </div>
      </div>
      <div class="flex justify-between items-center mt-2 text-xs text-gray-400">
        <span>ORS & IV Saline Stock:</span>
        <span class="font-mono text-cyan-400 font-bold">${h.orsliters} Liters</span>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderResources(resources) {
  const container = document.getElementById("resources-container");
  container.innerHTML = "";
  resources.forEach(r => {
    const card = document.createElement("div");
    card.className = "p-3 rounded-lg bg-gray-900/70 border border-gray-800 flex justify-between items-center";
    card.innerHTML = `
      <div>
        <div class="font-semibold text-sm text-gray-100">${r.type} <span class="text-xs font-mono text-gray-400">(${r.id})</span></div>
        <div class="text-xs text-gray-400">Base: ${r.location} | Driver: ${r.driver}</div>
      </div>
      <div class="text-right">
        <span class="px-2 py-0.5 rounded text-xs font-mono font-bold bg-cyan-950/60 text-cyan-400 border border-cyan-800">
          ${r.status}
        </span>
      </div>
    `;
    container.appendChild(card);
  });
}

// 7. Multi-Channel Alert Dispatch Simulator
function dispatchLiveAlert() {
  const channel = document.getElementById("alert-channel-select").value;
  const severity = document.getElementById("alert-severity-select").value;
  const targetWardName = currentWard ? currentWard.name : "All Critical Wards";

  playAlertSound();

  const logContainer = document.getElementById("alert-dispatch-logs");
  const timestamp = new Date().toLocaleTimeString();

  const logEntry = document.createElement("div");
  logEntry.className = "p-2 rounded bg-gray-900 border-l-4 border-red-500 text-xs font-mono text-gray-200 animate-fade-in";
  logEntry.innerHTML = `
    <div class="flex justify-between text-gray-400">
      <span>[${timestamp}] PROTOCOL TRIGGERED</span>
      <span class="text-red-400 font-bold">${severity}</span>
    </div>
    <div class="mt-1 text-white font-medium">Broadcasted via <span class="text-cyan-400 uppercase font-bold">${channel}</span> to ${targetWardName}</div>
    <div class="text-gray-400 mt-0.5">Status: 24,500 recipients notified | 3 Water Tankers Automated | Hospitals Pre-Alerted</div>
  `;

  logContainer.prepend(logEntry);

  // Show Toast
  showToast(`🚨 ${severity} dispatched to ${targetWardName} via ${channel.toUpperCase()}!`);
}

// 8. One-Click AI Municipal Auto-Dispatch
function triggerAutoDispatch() {
  playAlertSound();
  const city = CITIES_DATA[currentCityKey];
  const criticalWards = city.wards.filter(w => w.hhriScore >= 80);

  criticalWards.forEach((w, idx) => {
    w.waterTankersDeployed += 1;
  });

  const logContainer = document.getElementById("alert-dispatch-logs");
  const timestamp = new Date().toLocaleTimeString();

  const logEntry = document.createElement("div");
  logEntry.className = "p-2 rounded bg-gray-900 border-l-4 border-cyan-500 text-xs font-mono text-gray-200";
  logEntry.innerHTML = `
    <div class="flex justify-between text-gray-400">
      <span>[${timestamp}] AI MUNICIPAL AUTO-DISPATCH EXECUTED</span>
      <span class="text-cyan-400 font-bold">SUCCESS</span>
    </div>
    <div class="mt-1 text-white">Deployed 4 Cool Water Tankers & 2 Misting Vans to Top Risk Wards (${criticalWards.map(w=>w.id).join(', ')})</div>
  `;
  logContainer.prepend(logEntry);

  selectWard(currentWard);
  showToast(`⚡ AI Auto-Dispatch: Resources rerouted to ${criticalWards.length} critical wards.`);
}

// 9. Citizen Heat Vulnerability Calculator
function calculateCitizenRisk() {
  const age = parseInt(document.getElementById("calc-age").value) || 30;
  const hours = parseFloat(document.getElementById("calc-hours").value) || 2;
  const condition = document.getElementById("calc-condition").value;
  const ac = document.getElementById("calc-ac").value;

  let baseRisk = 30;
  if (age > 60 || age < 10) baseRisk += 25;
  baseRisk += hours * 8;
  if (condition === "yes") baseRisk += 20;
  if (ac === "no") baseRisk += 15;

  const finalScore = Math.min(Math.max(baseRisk, 10), 100);
  let statusText = "MODERATE RISK";
  let statusColor = "#eab308";

  if (finalScore > 75) {
    statusText = "CRITICAL HEATSTROKE DANGER";
    statusColor = "#ef4444";
  } else if (finalScore > 50) {
    statusText = "HIGH HEAT EXHAUSTION RISK";
    statusColor = "#f97316";
  }

  const resultBox = document.getElementById("calc-result");
  resultBox.classList.remove("hidden");
  resultBox.style.borderColor = statusColor;
  resultBox.innerHTML = `
    <div class="font-bold text-sm" style="color:${statusColor}">${statusText} (Personal Index: ${finalScore}/100)</div>
    <div class="text-xs text-gray-300 mt-1">
      Recommended Action: ${finalScore > 70 ? 'Cease all direct outdoor activity immediately between 12:00 - 16:30. Seek nearest air-cooled shelter and consume 500ml oral rehydration solution (ORS).' : 'Stay in shaded areas, carry insulated water flask, and take 15-min rest every hour.'}
    </div>
  `;
}

// 10. Web Audio API Alert Sound
function playAlertSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
    osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.25);
  } catch (e) {
    console.log("Audio not supported or blocked", e);
  }
}

// 11. Toast Notification Helper
function showToast(msg) {
  const toast = document.createElement("div");
  toast.className = "fixed bottom-5 right-5 z-50 px-4 py-3 rounded-lg bg-gray-900 border border-orange-500 text-white text-sm shadow-2xl font-sans flex items-center gap-2 animate-bounce";
  toast.innerHTML = `<span>⚡</span><span>${msg}</span>`;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

// 12. Helper: Live Timestamp
function updateLiveTimestamp() {
  const el = document.getElementById("live-timestamp");
  if (el) {
    const now = new Date();
    el.textContent = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ' ' + now.toLocaleTimeString();
  }
}

// 13. Event Listeners & Tab Controls
function initEventListeners() {
  // City Select
  document.getElementById("city-select").addEventListener("change", (e) => {
    loadCity(e.target.value);
  });

  // Layer Filter Buttons
  document.querySelectorAll(".map-layer-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".map-layer-btn").forEach(b => b.classList.remove("bg-orange-600", "text-white"));
      btn.classList.add("bg-orange-600", "text-white");
      currentMapMode = btn.dataset.mode;
      loadCity(currentCityKey);
    });
  });

  // Hour Range Slider
  const hourSlider = document.getElementById("forecast-hour-slider");
  if (hourSlider) {
    hourSlider.addEventListener("input", (e) => {
      const hours = ["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"];
      document.getElementById("slider-hour-display").textContent = hours[e.target.value];
    });
  }

  // Alert Trigger Button
  document.getElementById("btn-dispatch-alert").addEventListener("click", dispatchLiveAlert);

  // Auto-Dispatch Button
  document.getElementById("btn-auto-dispatch").addEventListener("click", triggerAutoDispatch);

  // Citizen Calculator Button
  document.getElementById("btn-calculate-risk").addEventListener("click", calculateCitizenRisk);

  // Documentation / Architecture Modal
  const docModal = document.getElementById("doc-modal");
  document.getElementById("btn-open-doc").addEventListener("click", () => {
    docModal.classList.remove("hidden");
  });
  document.getElementById("btn-close-doc").addEventListener("click", () => {
    docModal.classList.add("hidden");
  });
}
