import axios from 'axios';

// 1. CONFIGURACIÓN CENTRAL
const API_URL = "http://localhost:8085";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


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
    const response = await api.post('/usuarios', userData);
    return response.data;
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/usuarios/login', { email, password });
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
      console.error("Error servicio usuarios", error);
      return [];
    }
  }
};

// --- MICROSERVICIO DE PRODUCTOS ---
export const productService = {
  getAll: async () => {
    try {
      const response = await api.get('/api/productos'); 
      return response.data;
    } catch (error) {
      console.error("Error obteniendo productos:", error);
      return [];
    }
  },

  create: async (productData) => {
    try {
      const response = await api.post('/api/productos', productData); 
      return response.data;
    } catch (error) {
      console.error("Error creando producto:", error.response ? error.response.data : error.message);
      throw error;
    }
  }
};

// --- MICROSERVICIO DE CARRITO ---
export const cartService = {
  getCart: async (userId) => {
    try {
      const response = await api.get(`/api/cart/${userId}`);
      return response.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        return [];
      }
      console.error("Error obteniendo carrito:", error);
      return [];
    }
  },

  addToCart: async (userId, productId, cantidad) => {
    const response = await api.post(
      `/api/cart/${userId}/add`, 
      null,                              
      {
        params: {                
          productId: productId,
          quantity: cantidad
        }
      }
    );
    return response.data;
  },

  removeFromCart: async (itemId) => {
    await api.delete(`/api/cart/${itemId}`);
  },

  clearCart: async (userId) => {
    try {
      console.log("Solicitando limpieza de carrito (simulación)...");
      return Promise.resolve(); 
    } catch (error) {
      console.error("Error vaciando carrito", error);
    }
  }
};

export default api;