import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

// Table API functions
export const getTables = () => api.get('/tables');
export const getTable = (id) => api.get(`/tables/${id}`);
export const createTable = (tableData) => api.post('/tables', tableData);
export const updateTable = (id, tableData) => api.put(`/tables/${id}`, tableData);
export const deleteTable = (id) => api.delete(`/tables/${id}`);

// Row API functions
export const addRow = (tableId, rowData) => api.post(`/tables/${tableId}/rows`, rowData);
export const updateRow = (tableId, rowIndex, rowData) => api.put(`/tables/${tableId}/rows/${rowIndex}`, rowData);
export const deleteRow = (tableId, rowIndex) => api.delete(`/tables/${tableId}/rows/${rowIndex}`);

export default api;
