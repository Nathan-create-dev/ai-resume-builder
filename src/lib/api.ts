import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;

export const auth = {
    signup: (data: any) => api.post('/auth/signup', data),
    login: (data: any) => api.post('/auth/login', data),
};

export const resumes = {
    list: () => api.get('/resumes'),
    get: (id: string) => api.get(`/resumes/${id}`),
    create: (data: any) => api.post('/resumes', data),
    update: (id: string, data: any) => api.put(`/resumes/${id}`, data),
    generate: (id: string, prompt: string) => api.post(`/resumes/${id}/generate`, { prompt }),
};
