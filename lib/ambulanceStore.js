const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const weatherOptions = ['Clear', 'Rainy', 'Foggy', 'Storm Watch'];
const awarenessMessages = [
  'Stay alert: give way to emergency vehicles at intersections.',
  'Keep left and avoid lane blockage during siren alerts.',
  'Smart citizens save lives: clear the corridor quickly.',
  'Avoid sudden stops when ambulances approach from behind.'
];

const ambulances = [
  {
    id: 1,
    name: 'Ambulance Alpha',
    lat: 17.385,
    lng: 78.4867,
    speed: 42,
    signal: 'Emergency',
    alert: 'Ambulance approaching — Clear lane immediately.',
    heavyVehicleDetected: false,
    updatedAt: new Date().toISOString()
  },
  {
    id: 2,
    name: 'Ambulance Bravo',
    lat: 17.401,
    lng: 78.511,
    speed: 28,
    signal: 'Normal',
    alert: 'Monitoring route status.',
    heavyVehicleDetected: true,
    updatedAt: new Date().toISOString()
  }
];

function computePrediction(ambulance) {
  const speed = Number(ambulance.speed || 0);
  const trafficScore = clamp(80 - speed + (ambulance.heavyVehicleDetected ? 12 : 0), 0, 100);
  const trafficLevel = trafficScore > 65 ? 'High' : trafficScore > 40 ? 'Medium' : 'Low';

  const distanceKm = clamp((Math.abs(17.43 - ambulance.lat) + Math.abs(78.44 - ambulance.lng)) * 30, 1.2, 15);
  const etaMin = clamp(Math.round((distanceKm / Math.max(speed, 20)) * 60), 2, 45);

  const riskScore = clamp(
    (trafficLevel === 'High' ? 35 : trafficLevel === 'Medium' ? 20 : 10) +
      (speed > 70 ? 25 : speed > 50 ? 15 : 5) +
      (ambulance.signal === 'Emergency' ? 20 : 5),
    0,
    100
  );

  const riskLevel = riskScore > 70 ? 'Critical' : riskScore > 45 ? 'Elevated' : 'Moderate';
  const priority = ambulance.signal === 'Emergency' || riskScore > 60 ? 'P1 - Immediate' : 'P2 - Priority';

  return {
    trafficLevel,
    etaMin,
    riskLevel,
    priority,
    weatherImpact: weatherOptions[(ambulance.id + etaMin) % weatherOptions.length],
    publicMessage: awarenessMessages[(ambulance.id + speed) % awarenessMessages.length],
    greenCorridor: ambulance.signal === 'Emergency' || trafficLevel === 'High',
    systemHealth: speed > 0 ? 'Optimal' : 'Sensor Check Required'
  };
}

function getData() {
  const allAmbulances = ambulances.map((item) => ({
    ...item,
    prediction: computePrediction(item)
  }));

  return {
    timestamp: new Date().toISOString(),
    notificationHistory: allAmbulances.map((item) => ({
      id: `${item.id}-${item.updatedAt}`,
      message: item.alert,
      time: item.updatedAt
    })),
    ambulances: allAmbulances
  };
}

function updateAmbulance(payload) {
  const id = Number(payload.id);
  if (!id) {
    return { error: 'Invalid ambulance id.' };
  }

  const existing = ambulances.find((item) => item.id === id);
  if (existing) {
    existing.lat = Number(payload.lat ?? existing.lat);
    existing.lng = Number(payload.lng ?? existing.lng);
    existing.speed = Number(payload.speed ?? existing.speed);
    existing.signal = payload.signal || existing.signal;
    existing.alert = payload.alert || existing.alert;
    existing.heavyVehicleDetected =
      typeof payload.heavyVehicleDetected === 'boolean'
        ? payload.heavyVehicleDetected
        : existing.heavyVehicleDetected;
    existing.updatedAt = new Date().toISOString();
  } else {
    ambulances.push({
      id,
      name: `Ambulance ${id}`,
      lat: Number(payload.lat || 0),
      lng: Number(payload.lng || 0),
      speed: Number(payload.speed || 0),
      signal: payload.signal || 'Normal',
      alert: payload.alert || 'Status update received.',
      heavyVehicleDetected: Boolean(payload.heavyVehicleDetected),
      updatedAt: new Date().toISOString()
    });
  }

  return { success: true, data: getData() };
}

module.exports = { getData, updateAmbulance };
