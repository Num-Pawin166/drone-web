import { DRONE_ID, API_SERVER_URL } from './env.js';

async function fetchConfig() {
  try {
    const res = await fetch(`${API_SERVER_URL}/configs/${DRONE_ID}`);
    const data = await res.json();
    document.getElementById('config').innerHTML = `
      <p>Drone ID: ${data.drone_id}</p>
      <p>Drone Name: ${data.drone_name}</p>
      <p>Light: ${data.light}</p>
      <p>Country: ${data.country}</p>
    `;
    localStorage.setItem('droneConfig', JSON.stringify(data));
  } catch (error) {
    document.getElementById('config').innerHTML = 'Failed to load config. Check API Server & CORS';
  }
}

fetchConfig();
