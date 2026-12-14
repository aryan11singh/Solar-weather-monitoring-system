# ☀️ Solar Weather Monitoring System

A real-time solar weather monitoring dashboard that tracks space weather conditions, solar events, and their potential impact on Earth.

**Live Demo:** [Solar Weather Monitoring](https://solar-weather-monitoring.onrender.com)

## 🌟 Features

- **Real-Time Solar Data** — Live monitoring of solar flares, coronal mass ejections (CMEs), geomagnetic storms, and solar energetic particles
- **Interactive Dashboard** — Clean, responsive interface with data visualizations
- **Event Timeline** — Historical view of recent solar events with detailed metadata
- **Impact Assessment** — Estimated Earth-impact predictions for tracked solar phenomena
- **Dark/Light Mode** — Comfortable viewing in any lighting condition

## 🛠️ Tech Stack

| Category   | Technology                            |
| ---------- | ------------------------------------- |
| Frontend   | HTML, CSS, JavaScript                 |
| Backend    | Python (`http.server` proxy)          |
| Space Data | NASA DONKI & NOAA Space Weather feeds |
| Earth API  | Open-Meteo Forecast & Nominatim       |

## 🚀 Getting Started

### Prerequisites

- Python 3.x
- Optional NASA API key ([api.nasa.gov](https://api.nasa.gov/))

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/aryan11singh/Solar-weather-monitoring-system.git
   cd Solar-weather-monitoring-system
   ```

2. Start the server:

   ```bash
   python server.py
   ```

3. Open your browser at `http://localhost:8181`.

## 📁 Project Structure

```text
Solar-weather-monitoring-system/
├── data/
├── api.js
├── app.js
├── index.html
├── login.css
├── login.html
├── login.js
├── render.yaml
├── server.py
├── style.css
└── README.md
```

## 📡 API Reference

This project serves space-weather feeds and proxies live weather/geocoding requests via `server.py`.

| Endpoint                 | Description                        |
| ------------------------ | ---------------------------------- |
| `/data/solar_wind.json`  | Local NOAA-format solar wind feed  |
| `/data/kp_index.json`    | Geomagnetic Kp index & forecasts   |
| `/data/cme.json`         | Coronal Mass Ejection (CME) events |
| `/api/weather`           | Open-Meteo Earth weather proxy     |
| `/api/geocode`           | Nominatim city geocoding proxy     |
