import axios from 'axios';

// ============================================
// CONFIGURATION DE BASE
// ============================================

const API_URL = 'http://localhost:5001/api'; // <-- Ovay ho 5001

console.log('🔗 API URL:', API_URL);

// ============================================
// CREATION DE L'INSTANCE AXIOS
// ============================================

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  timeout: 30000
});

// ============================================
// TEST DE CONNEXION AU DEMARRAGE
// ============================================

console.log('📤 Test de connexion au backend...');
api.get('/health')
  .then(response => {
    console.log('✅ Connexion API réussie:', response.data);
  })
  .catch(error => {
    console.error('❌ Erreur de connexion API:');
    console.error('   - Message:', error.message);
    console.error('   - URL:', API_URL);
    console.error('   - Vérifiez que le backend est en cours d\'exécution sur http://localhost:5001');
  });

// ============================================
// INTERCEPTEURS
// ============================================

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log(`📤 ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Erreur de requête:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log(`📥 ${response.config.url} - Status: ${response.status}`);
    return response;
  },
  (error) => {
    console.error('❌ API Error:', error.message);
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    
    if (error.message === 'Network Error') {
      console.error('🌐 Erreur réseau - Vérifiez que le backend est en cours d\'exécution');
    }
    
    return Promise.reject(error);
  }
);

// ============================================
// SERVICES MESSAGES
// ============================================

export const messageService = {
  getAll: () => api.get('/messages'),
  getUnread: () => api.get('/messages/unread'),
  getUnreadCount: () => api.get('/messages/unread-count'),
  getById: (id) => api.get(`/messages/${id}`),
  create: (data) => {
    console.log('📤 Envoi du message via API:', data);
    return api.post('/messages', data);
  },
  markAsRead: (id) => api.put(`/messages/${id}/read`),
  delete: (id) => api.delete(`/messages/${id}`)
};

// ============================================
// AUTRES SERVICES
// ============================================

export const authService = {
  login: (credentials) => {
    console.log('📤 Envoi login:', credentials.email);
    return api.post('/auth/login', credentials);
  },
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
  updatePhoto: (formData) => api.put('/auth/profile-photo', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  createAdmin: (data) => api.post('/auth/create-admin', data)
};

export const projectService = {
  getAll: () => api.get('/projects'),
  getFeatured: () => api.get('/projects/featured'),
  getById: (id) => api.get(`/projects/${id}`),
  create: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'image' && data[key] instanceof File) {
        formData.append('image', data[key]);
      } else {
        formData.append(key, data[key]);
      }
    });
    return api.post('/projects', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  update: (id, data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (key === 'image' && data[key] instanceof File) {
        formData.append('image', data[key]);
      } else {
        formData.append(key, data[key]);
      }
    });
    return api.put(`/projects/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  delete: (id) => api.delete(`/projects/${id}`)
};

export const skillService = {
  getAll: () => api.get('/skills'),
  getByCategory: (category) => api.get(`/skills/category/${category}`),
  getById: (id) => api.get(`/skills/${id}`),
  create: (data) => api.post('/skills', data),
  update: (id, data) => api.put(`/skills/${id}`, data),
  delete: (id) => api.delete(`/skills/${id}`)
};

export const serviceService = {
  getAll: () => api.get('/services'),
  getById: (id) => api.get(`/services/${id}`),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`)
};

export const statsService = {
  getStats: () => api.get('/stats'),
  update: (data) => api.put('/stats', data)
};

export const experienceService = {
  getAll: () => api.get('/experiences'),
  getCurrent: () => api.get('/experiences/current'),
  getById: (id) => api.get(`/experiences/${id}`),
  create: (data) => api.post('/experiences', data),
  update: (id, data) => api.put(`/experiences/${id}`, data),
  delete: (id) => api.delete(`/experiences/${id}`)
};

export default api;