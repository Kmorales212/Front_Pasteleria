import axios from 'axios';

// 1. Crear instancia de Axios
// Cambia la URL base si tu Gateway corre en otro puerto, por defecto suele ser 8080
const api = axios.create({
  baseURL: 'http://localhost:8080', 
  headers: {
    'Content-Type': 'application/json',
  },
});

// 2. Configurar el Interceptor
api.interceptors.request.use(
  (config) => {
    // Busca el token en el almacenamiento local
    const token = localStorage.getItem('token'); 
    
    // Si existe, lo agrega al header Authorization
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;