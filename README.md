# ThermoGuard AI (UshnaRakshak)
### AI-Powered Hyperlocal Heat-Stress & Vulnerability Early Warning System
**Smart India Hackathon 2026 | Problem Statement: SW-PS-51 | Theme: Climate & Public Health**

---

## 🌟 Live Features & Capabilities
1. **Interactive Ward-Level Heat Risk GIS Map (Leaflet.js):**
   - High-resolution spatial mapping downscaled to 100m–500m ward resolution.
   - Dynamic layer toggles: **HHRI Heat Risk**, **Satellite Land Surface Temperature (LST)**, **Wet Bulb Globe Temperature (WBGT)**, **Tree Canopy (NDVI)**, and **Socio-Economic Vulnerability (SoVI)**.
   - Interactive ward selection displaying real-time micro-climate indicators, slum density, and outdoor labor exposure.
2. **72-Hour Biometeorological Forecaster (Chart.js):**
   - Hourly Dry-Bulb Ambient Temperature vs. Physiological Wet-Bulb Globe Temperature (WBGT).
   - Real-time **Critical 32°C WBGT Hazard Line** indicating dangerous exposure windows for laborers.
   - Interactive hour-scrubbing time slider.
3. **Automated Multi-Channel Alert Dispatcher:**
   - Simulated broadcast to WhatsApp Business API, Regional SMS, Vernacular IVR Voice Calls, and Public Address systems.
   - Real-time audio alerts and audit logging.
4. **1-Click AI Municipal Resource Optimizer:**
   - Autonomous rerouting and deployment of cool water tankers, high-pressure misting vans, and emergency cooling shelters to top risk wards.
5. **Hospital Heatstroke Surge Readiness Monitor:**
   - Live bed occupancy tracking in heatwave emergency wards and ORS / IV Saline reserve indicators.
6. **Citizen Personal Heat Vulnerability Calculator:**
   - Risk assessment considering age, daily outdoor hours, medical conditions, and home cooling access.
7. **System Architecture & Mathematical Formulation Modal:**
   - Complete KaTeX formula breakdown for $HHRI$ and 4-tier pipeline architecture.

---

## 🚀 How to Run the Website

### Option 1: Direct Browser Launch
Simply double-click or open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Local HTTP Server (VS Code / Python / Node)
- If using VS Code: Right-click `index.html` and select **"Open with Live Server"**.
- If using Node: `npx serve .`
- If using Python: `python -m http.server 3000`

---

## 📁 Repository Structure
```
c:\weather\
├── index.html                           # Main interactive command center dashboard
├── styles.css                           # Glassmorphism, animations & dark telemetry theme
├── app.js                               # Application logic, Leaflet mapping & Chart.js engine
├── data.js                              # Geospatial ward data, hospitals & emergency resources
├── heat_stress_dashboard_mockup.jpg     # High-resolution UI mockup for SIH presentation
├── SIH2026-SW-PS-51-...pptx             # Official SIH PowerPoint template
└── README.md                            # Documentation and feature guide
```
