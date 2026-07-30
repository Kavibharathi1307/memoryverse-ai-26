import axios from 'axios';

// -------------------------------------------------------------------
// Axios instance with base configuration for the backend API
// -------------------------------------------------------------------
const API = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for consistent error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject({ ...error, message });
  }
);

// ======================== API Functions ============================

export const getDocuments = (params) => API.get('/documents', { params });
export const getDocumentById = (id) => API.get(`/documents/${id}`);
export const getDashboard = () => API.get('/dashboard');
export const getTimeline = () => API.get('/timeline');
export const getProfile = () => API.get('/profile');
export const searchDocuments = (query) => API.get('/search', { params: { q: query } });
export const askAssistant = (message) => API.post('/assistant', { message });
export const getKnowledgeGraph = () => API.get('/knowledge-graph');

// File upload with multipart/form-data
export const uploadDocumentApi = (formData) =>
  API.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 60000, // longer timeout for uploads
  });

export default API;
