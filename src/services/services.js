import api from './api';

// Servicios de autenticación
export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    return JSON.parse(localStorage.getItem('user') || 'null');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

// Servicios de usuarios
export const userService = {
  getAll: async () => {
    const response = await api.get('/usuarios');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/usuarios/${id}`);
    return response.data;
  },

  create: async (userData) => {
    const response = await api.post('/usuarios', userData);
    return response.data;
  },

  update: async (id, userData) => {
    const response = await api.put(`/usuarios/${id}`, userData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/usuarios/${id}`);
    return response.data;
  }
};

// Servicios de conferencistas
export const conferencistasService = {
  getAll: async () => {
    const response = await api.get('/conferencistas');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/conferencistas/${id}`);
    return response.data;
  },

  create: async (conferencistaData) => {
    const response = await api.post('/conferencistas', conferencistaData);
    return response.data;
  },

  update: async (id, conferencistaData) => {
    const response = await api.put(`/conferencistas/${id}`, conferencistaData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/conferencistas/${id}`);
    return response.data;
  }
};

// Servicios de auditorios
export const auditoriosService = {
  getAll: async () => {
    const response = await api.get('/auditorios');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/auditorios/${id}`);
    return response.data;
  },

  create: async (auditorioData) => {
    const response = await api.post('/auditorios', auditorioData);
    return response.data;
  },

  update: async (id, auditorioData) => {
    const response = await api.put(`/auditorios/${id}`, auditorioData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/auditorios/${id}`);
    return response.data;
  }
};

// Servicios de reservas
export const reservasService = {
  getAll: async () => {
    const response = await api.get('/reservas');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/reservas/${id}`);
    return response.data;
  },

  create: async (reservaData) => {
    const response = await api.post('/reservas', reservaData);
    return response.data;
  },

  update: async (id, reservaData) => {
    const response = await api.put(`/reservas/${id}`, reservaData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/reservas/${id}`);
    return response.data;
  }
};
