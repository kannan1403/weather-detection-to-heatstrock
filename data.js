// Comprehensive Geospatial & Environmental Dataset for Hyperlocal Heat-Stress Early Warning Platform
// Configured for SIH 2026 Problem Statement SW-PS-51

const CITIES_DATA = {
  delhi: {
    name: "Delhi-NCR",
    center: [28.6139, 77.2090],
    zoom: 12,
    ambientTemp: 41.8,
    ambientHumidity: 48,
    baseLST: 46.2,
    wards: [
      {
        id: "DEL-W12",
        name: "Ward 12: Anand Parbat & Naraina Industrial",
        type: "Dense Industrial & Informal Settlement",
        coordinates: [28.6600, 77.1650],
        bounds: [
          [28.6500, 77.1550],
          [28.6700, 77.1750]
        ],
        polygon: [
          [28.652, 77.155], [28.670, 77.158], [28.668, 77.175], [28.650, 77.170]
        ],
        temp: 45.6,
        lst: 48.9,
        humidity: 52,
        wbgt: 33.4, // Extremely dangerous
        utci: 46.8,
        heatIndex: 51.2,
        uhiAnomaly: "+4.2°C",
        ndvi: 0.08, // Very low vegetation
        albedo: 0.12, // Dark asphalt/tar roofs
        population: 142000,
        outdoorWorkers: 38500,
        slumDensity: "82%",
        soviScore: 0.88,
        hhriScore: 92.4, // Critical Risk
        riskLevel: "CRITICAL",
        riskColor: "#ef4444",
        dangerousWindow: "11:30 - 16:45",
        waterKiosksAvailable: 3,
        coolingShelters: 1,
        waterTankersDeployed: 2,
        status: "Red Alert Active"
      },
      {
        id: "DEL-W04",
        name: "Ward 04: Chandni Chowk & Old Delhi",
        type: "High Density Commercial & Heritage",
        coordinates: [28.6562, 77.2300],
        bounds: [
          [28.6460, 77.2200],
          [28.6660, 77.2400]
        ],
        polygon: [
          [28.648, 77.222], [28.665, 77.224], [28.663, 77.239], [28.646, 77.236]
        ],
        temp: 44.2,
        lst: 47.1,
        humidity: 50,
        wbgt: 32.1,
        utci: 44.5,
        heatIndex: 48.6,
        uhiAnomaly: "+3.5°C",
        ndvi: 0.11,
        albedo: 0.15,
        population: 185000,
        outdoorWorkers: 42000,
        slumDensity: "64%",
        soviScore: 0.79,
        hhriScore: 84.8,
        riskLevel: "SEVERE",
        riskColor: "#f97316",
        dangerousWindow: "12:00 - 16:30",
        waterKiosksAvailable: 5,
        coolingShelters: 2,
        waterTankersDeployed: 3,
        status: "Orange Warning Active"
      },
      {
        id: "DEL-W08",
        name: "Ward 08: Connaught Place & Chanakyapuri",
        type: "Low Density Commercial & Green Diplomatic",
        coordinates: [28.6050, 77.2000],
        bounds: [
          [28.5900, 77.1850],
          [28.6200, 77.2150]
        ],
        polygon: [
          [28.592, 77.186], [28.618, 77.188], [28.616, 77.214], [28.590, 77.210]
        ],
        temp: 39.8,
        lst: 41.5,
        humidity: 44,
        wbgt: 28.2,
        utci: 38.0,
        heatIndex: 41.2,
        uhiAnomaly: "-1.8°C",
        ndvi: 0.46, // High tree canopy
        albedo: 0.28,
        population: 58000,
        outdoorWorkers: 7200,
        slumDensity: "12%",
        soviScore: 0.24,
        hhriScore: 36.2,
        riskLevel: "MODERATE",
        riskColor: "#eab308",
        dangerousWindow: "13:30 - 15:30",
        waterKiosksAvailable: 12,
        coolingShelters: 4,
        waterTankersDeployed: 1,
        status: "Normal Vigilance"
      },
      {
        id: "DEL-W19",
        name: "Ward 19: Okhla Industrial Phase II & JJ Clusters",
        type: "Heavy Industrial & Slum Belt",
        coordinates: [28.5280, 77.2750],
        bounds: [
          [28.5150, 77.2600],
          [28.5410, 77.2900]
        ],
        polygon: [
          [28.516, 77.262], [28.539, 77.264], [28.538, 77.288], [28.515, 77.285]
        ],
        temp: 45.1,
        lst: 48.3,
        humidity: 54,
        wbgt: 33.1,
        utci: 46.2,
        heatIndex: 50.8,
        uhiAnomaly: "+3.9°C",
        ndvi: 0.09,
        albedo: 0.11,
        population: 165000,
        outdoorWorkers: 49000,
        slumDensity: "88%",
        soviScore: 0.91,
        hhriScore: 94.6,
        riskLevel: "CRITICAL",
        riskColor: "#ef4444",
        dangerousWindow: "11:15 - 17:00",
        waterKiosksAvailable: 2,
        coolingShelters: 1,
        waterTankersDeployed: 2,
        status: "Red Alert Active"
      },
      {
        id: "DEL-W23",
        name: "Ward 23: Rohini Sector 16 & 17",
        type: "Planned Residential & Commercial Suburb",
        coordinates: [28.7300, 77.1200],
        bounds: [
          [28.7150, 77.1050],
          [28.7450, 77.1350]
        ],
        polygon: [
          [28.718, 77.108], [28.742, 77.110], [28.740, 77.132], [28.716, 77.130]
        ],
        temp: 42.1,
        lst: 44.8,
        humidity: 46,
        wbgt: 29.8,
        utci: 41.2,
        heatIndex: 44.3,
        uhiAnomaly: "+0.8°C",
        ndvi: 0.28,
        albedo: 0.22,
        population: 110000,
        outdoorWorkers: 15400,
        slumDensity: "25%",
        soviScore: 0.42,
        hhriScore: 54.1,
        riskLevel: "HIGH",
        riskColor: "#f59e0b",
        dangerousWindow: "13:00 - 16:00",
        waterKiosksAvailable: 8,
        coolingShelters: 3,
        waterTankersDeployed: 1,
        status: "Caution"
      }
    ],
    hourlyForecast: [
      { hour: "06:00", temp: 31.2, wbgt: 24.1, humidity: 68, risk: "LOW", alert: "Green" },
      { hour: "08:00", temp: 34.5, wbgt: 26.5, humidity: 60, risk: "MODERATE", alert: "Yellow" },
      { hour: "10:00", temp: 38.4, wbgt: 29.2, humidity: 54, risk: "HIGH", alert: "Orange" },
      { hour: "12:00", temp: 42.8, wbgt: 32.1, humidity: 49, risk: "SEVERE", alert: "Red" },
      { hour: "14:00", temp: 45.6, wbgt: 33.4, humidity: 46, risk: "CRITICAL", alert: "Extreme Red" },
      { hour: "16:00", temp: 44.1, wbgt: 32.6, humidity: 47, risk: "CRITICAL", alert: "Extreme Red" },
      { hour: "18:00", temp: 40.2, wbgt: 29.8, humidity: 53, risk: "HIGH", alert: "Orange" },
      { hour: "20:00", temp: 36.5, wbgt: 27.4, humidity: 59, risk: "MODERATE", alert: "Yellow" },
      { hour: "22:00", temp: 33.8, wbgt: 25.8, humidity: 64, risk: "LOW", alert: "Green" }
    ],
    hospitals: [
      { name: "Lok Nayak Jai Prakash (LNJP) Hospital", wardsServed: "Ward 04, Ward 12", bedsTotal: 80, bedsOccupied: 68, orsliters: 450, status: "Critical Surge" },
      { name: "AIIMS Delhi Emergency Heat Wing", wardsServed: "Ward 08, Ward 19", bedsTotal: 120, bedsOccupied: 74, orsliters: 920, status: "Moderate Load" },
      { name: "Safdarjung Hospital Heat Center", wardsServed: "Ward 19, Ward 23", bedsTotal: 90, bedsOccupied: 78, orsliters: 600, status: "High Alert" }
    ],
    emergencyResources: [
      { id: "TRK-01", type: "Municipal Water Tanker (10kL)", location: "Anand Parbat Depot", status: "Dispatched to Ward 12", driver: "Rajesh K.", contact: "+91 98110-XXXXX" },
      { id: "TRK-02", type: "Municipal Water Tanker (10kL)", location: "Okhla Central Yard", status: "Dispatched to Ward 19", driver: "Mohd. Arif", contact: "+91 98712-XXXXX" },
      { id: "MST-01", type: "High-Pressure Misting Van", location: "Connaught Place Fire Stn", status: "Active in Ward 04", driver: "Suresh P.", contact: "+91 99534-XXXXX" },
      { id: "SHT-01", type: "Air-Cooled Community Shelter", location: "Okhla JJ Camp 4", status: "Occupancy: 84/100", manager: "Anita Devi", contact: "+91 98991-XXXXX" }
    ]
  },

  ahmedabad: {
    name: "Ahmedabad",
    center: [23.0225, 72.5714],
    zoom: 12,
    ambientTemp: 43.4,
    ambientHumidity: 42,
    baseLST: 47.8,
    wards: [
      {
        id: "AMD-W01",
        name: "Ward 01: Naroda & Odhav Industrial Belt",
        type: "Chemical & Textile Industrial",
        coordinates: [23.0650, 72.6500],
        bounds: [[23.0500, 72.6350], [23.0800, 72.6650]],
        polygon: [[23.052, 72.636], [23.078, 72.638], [23.076, 72.664], [23.050, 72.660]],
        temp: 46.2,
        lst: 49.5,
        humidity: 46,
        wbgt: 33.8,
        utci: 47.5,
        heatIndex: 52.0,
        uhiAnomaly: "+4.6°C",
        ndvi: 0.06,
        albedo: 0.10,
        population: 190000,
        outdoorWorkers: 52000,
        slumDensity: "85%",
        soviScore: 0.93,
        hhriScore: 96.2,
        riskLevel: "CRITICAL",
        riskColor: "#ef4444",
        dangerousWindow: "11:00 - 17:15",
        waterKiosksAvailable: 4,
        coolingShelters: 2,
        waterTankersDeployed: 4,
        status: "Red Alert Active"
      },
      {
        id: "AMD-W02",
        name: "Ward 02: Bopal & Satellite Area",
        type: "Modern Residential High-Rise",
        coordinates: [23.0300, 72.5050],
        bounds: [[23.0150, 72.4900], [23.0450, 72.5200]],
        polygon: [[23.018, 72.492], [23.042, 72.494], [23.040, 72.518], [23.016, 72.515]],
        temp: 41.5,
        lst: 43.8,
        humidity: 40,
        wbgt: 28.6,
        utci: 39.8,
        heatIndex: 43.1,
        uhiAnomaly: "+0.4°C",
        ndvi: 0.32,
        albedo: 0.26,
        population: 135000,
        outdoorWorkers: 11000,
        slumDensity: "18%",
        soviScore: 0.31,
        hhriScore: 42.5,
        riskLevel: "MODERATE",
        riskColor: "#eab308",
        dangerousWindow: "13:00 - 15:30",
        waterKiosksAvailable: 10,
        coolingShelters: 3,
        waterTankersDeployed: 1,
        status: "Normal Vigilance"
      }
    ],
    hourlyForecast: [
      { hour: "06:00", temp: 32.0, wbgt: 24.5, humidity: 62, risk: "LOW", alert: "Green" },
      { hour: "09:00", temp: 37.8, wbgt: 28.4, humidity: 50, risk: "HIGH", alert: "Orange" },
      { hour: "12:00", temp: 43.5, wbgt: 32.5, humidity: 44, risk: "SEVERE", alert: "Red" },
      { hour: "14:30", temp: 46.2, wbgt: 33.8, humidity: 42, risk: "CRITICAL", alert: "Extreme Red" },
      { hour: "17:00", temp: 43.1, wbgt: 31.8, humidity: 45, risk: "SEVERE", alert: "Red" },
      { hour: "20:00", temp: 38.0, wbgt: 28.0, humidity: 52, risk: "MODERATE", alert: "Yellow" }
    ],
    hospitals: [
      { name: "Ahmedabad Civil Hospital Heatwave Center", wardsServed: "Ward 01, Ward 02", bedsTotal: 150, bedsOccupied: 112, orsliters: 1100, status: "Critical Surge" }
    ],
    emergencyResources: [
      { id: "AMD-TRK-01", type: "Municipal Cool Water Tanker", location: "Naroda Fire Station", status: "Active in Ward 01", driver: "Bipin Patel", contact: "+91 98250-XXXXX" }
    ]
  }
};

// Heat Risk Reference Scale (NDMA & WHO Standards)
const RISK_THRESHOLDS = {
  LOW: { min: 0, max: 40, color: "#10b981", label: "Green - Safe / Normal", desc: "No immediate heat threat. Maintain regular hydration." },
  MODERATE: { min: 41, max: 60, color: "#eab308", label: "Yellow - Caution", desc: "Fatigue possible with prolonged exposure. Outdoor workers should seek shade." },
  HIGH: { min: 61, max: 75, color: "#f97316", label: "Orange - Severe Warning", desc: "Heat cramps and heat exhaustion likely. Direct sunlight dangerous between 12-4 PM." },
  CRITICAL: { min: 76, max: 100, color: "#ef4444", label: "Red - Extreme Emergency", desc: "Lethal Heatstroke imminent with prolonged physical labor. Municipal cooling mobilized." }
};
