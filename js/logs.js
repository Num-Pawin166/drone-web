import { API_SERVER_URL } from './env.js';

async function fetchLogs() {
    try {
        const config = JSON.parse(localStorage.getItem('droneConfig'));
        if (!config) throw new Error('Config not loaded');

        const res = await fetch(`${API_SERVER_URL}/logs/${config.drone_id}`);
        if (!res.ok) throw new Error('Failed to fetch logs');

        const logs = await res.json();

        const tbody = document.querySelector('#logsTable tbody');
        tbody.innerHTML = '';

        logs.forEach(log => {
            const row = `<tr>
                <td>${new Date(log.created).toLocaleString()}</td>
                <td>${log.country}</td>
                <td>${log.drone_id}</td>
                <td>${log.drone_name}</td>
                <td>${log.celsius}</td>
            </tr>`;
            tbody.innerHTML += row;
        });
    } catch (error) {
        console.error(error);
        alert('Failed to load logs');
    }
}

fetchLogs();
