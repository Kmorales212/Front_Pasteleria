import axios from 'axios';

// 1. CONFIGURACIÓN CENTRAL (AXIOS + INTERCEPTOR)
const API_URL = "http://localhost:8085";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// EL INTERCEPTOR MÁGICO
// (Se ejecuta antes de cada petición para pegar el token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- MICROSERVICIO DE USUARIOS ---
export const userService = {
  create: async (userData) => {
    // Axios lanza error automáticamente si no es 2xx, simplificando el código
    const response = await api.post('/usuarios', userData);
    return response.data;
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/usuarios/login', { email, password });
      // IMPORTANTE: Aquí asumimos que el backend devuelve el token.
      // Si tu backend devuelve { token: "..." }, el componente debe guardarlo.
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Credenciales incorrectas');
    }
  },

  getAll: async () => {
    try {
      const response = await api.get('/usuarios');
      return response.data;
    } catch (error) {
      console.error("Error conectando con servicio de usuarios", error);
      return [];
    }
  }
};

// --- MICROSERVICIO DE PRODUCTOS ---
export const productService = {
  getAll: async () => {
    try {
      const response = await api.get('/productos');
      return response.data;
    } catch (error) {
      console.error("Error obteniendo productos:", error);
      return [];
    }
  },

  create: async (productData) => {
    const response = await api.post('/productos', productData);
    return response.data;
  }
};

// --- MICROSERVICIO DE CARRITO ---
export const cartService = {
  getCart: async (userId) => {
    try {
      const response = await api.get(`/carrito/${userId}`);
      return response.data;
    } catch (error) {
      // Mantenemos tu lógica: si es 404 (no existe carrito), devolvemos array vacío
      if (error.response && error.response.status === 404) {
        return [];
      }
      console.error("Error en servicio de carrito:", error);
      return [];
    }
  },

  addToCart: async (userId, productId, cantidad) => {
    // Axios convierte el objeto a JSON automáticamente
    const response = await api.post('/carrito', { userId, productId, cantidad });
    return response.data;
  },

  removeFromCart: async (userId, productId) => {
    await api.delete(`/carrito/${userId}/item/${productId}`);
  },

  clearCart: async (userId) => {
    await api.delete(`/carrito/${userId}`);
  }
};

export default api;