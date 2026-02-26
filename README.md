# AI Smart Ambulance Traffic Clearance System

A full-stack smart city emergency response dashboard built with **Next.js**, **Tailwind CSS**, and **Node.js API routes**. The system simulates real-time ambulance telemetry, AI-based traffic predictions, emergency notifications, signal control, and admin overrides.

## Features

- Glassmorphism dark dashboard UI with gradient background and smooth animations.
- Real-time ambulance tracking with auto-refresh every 3 seconds.
- Google Maps Embed-based live location panel.
- AI simulation for:
  - Traffic congestion level (Low/Medium/High)
  - ETA to hospital
  - Accident risk level
  - Emergency priority
- Emergency alert panel with flashing card, sound support, and notification history.
- Signal control simulation with green corridor indicator and emergency buttons.
- Admin login panel (demo credentials) with manual signal override.
- IoT-ready update endpoint compatible with Arduino/ESP32 JSON payloads.
- Extra smart-city widgets: weather impact, heavy vehicle detection, public awareness, system health.

## Folder Structure

```txt
.
├── components/
│   ├── AlertPanel.js
│   ├── AmbulanceCard.js
│   ├── SignalControlPanel.js
│   └── StatCard.js
├── lib/
│   └── ambulanceStore.js
├── pages/
│   ├── api/
│   │   ├── data.js
│   │   └── update.js
│   ├── _app.js
│   ├── admin.js
│   └── index.js
├── public/
├── styles/
│   └── globals.css
├── next.config.js
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API Endpoints

### `GET /api/data`
Returns all ambulance telemetry with prediction metadata.

### `POST /api/update`
Updates ambulance data and returns recalculated dashboard data.

Request body example:

```json
{
  "id": 1,
  "lat": 17.38,
  "lng": 78.48,
  "speed": 40,
  "signal": "Emergency",
  "alert": "Ambulance Approaching",
  "heavyVehicleDetected": true
}
```

cURL example:

```bash
curl -X POST http://localhost:3000/api/update \
  -H "Content-Type: application/json" \
  -d '{"id":1,"lat":17.38,"lng":78.48,"speed":40,"signal":"Emergency","alert":"Ambulance Approaching"}'
```

## Admin Demo Login

- Username: `admin`
- Password: `admin123`

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep default build settings for Next.js.
4. Deploy.

No database or external server setup is needed (in-memory backend data).

## Arduino / ESP32 Integration Later

Send JSON telemetry to `/api/update` from your IoT module over HTTP POST.

Pseudo payload from ESP32:

```cpp
// send JSON body
{
  "id": 2,
  "lat": 17.401,
  "lng": 78.511,
  "speed": 35,
  "signal": "Emergency",
  "alert": "Ambulance approaching",
  "heavyVehicleDetected": false
}
```

Tip: add API authentication token headers before production deployment.
