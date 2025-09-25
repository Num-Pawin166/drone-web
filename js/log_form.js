import { API_SERVER_URL } from './env.js';

const form = document.getElementById('tempForm');

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const celsius = parseFloat(form.celsius.value);
    const config = JSON.parse(localStorage.getItem('droneConfig'));

    if (!config) {
        alert('Config not loaded!');
        return;
    }

    const payload = {
        drone_id: config.drone_id,
        drone_name: config.drone_name,
        country: config.country,
        celsius
    };

    try {
        const res = await fetch(`${API_SERVER_URL}/logs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error('Failed to submit log');
        alert('Log submitted successfully!');
        form.reset();
    } catch (error) {
        console.error(error);
        alert('Failed to submit log');
    }
});
