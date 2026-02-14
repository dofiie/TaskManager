import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001/api', // Adjust port and path to match your backend
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;