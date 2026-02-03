import axios from 'axios';

// URL backend Laravel
const API_URL = 'http://localhost:8000/api';

// Ambil token JWT dari localStorage
const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const api = {
  // ----------------------------
  // USER
  // ----------------------------
  registerUser: async (name, email, password) => {
    const res = await axios.post(`${API_URL}/user/register`, { name, email, password });
    return res.data;
  },

  loginUser: async (email, password) => {
    const res = await axios.post(`${API_URL}/user/login`, { email, password });
    // simpan JWT token di localStorage
    localStorage.setItem('token', res.data); // JWT dikirim langsung
    return res.data;
  },

  // ----------------------------
  // ADMIN
  // ----------------------------
  registerAdmin: async (name, email, password) => {
    const res = await axios.post(`${API_URL}/admin/register`, { name, email, password });
    return res.data;
  },

  loginAdmin: async (email, password) => {
    const res = await axios.post(`${API_URL}/admin/login`, { email, password });
    localStorage.setItem('token', res.data); // JWT dikirim langsung
    return res.data;
  },

  // ----------------------------
  // ME
  // ----------------------------
  me: async () => {
    const res = await axios.get(`${API_URL}/me`, { headers: getAuthHeader() });
    return res.data;
  },

  // ----------------------------
  // LOGOUT
  // ----------------------------
  logout: async () => {
    const res = await axios.post(`${API_URL}/logout`, {}, { headers: getAuthHeader() });
    localStorage.removeItem('token');
    return res.data;
  },

  // ----------------------------
  // ITEM USER & ADMIN
  // ----------------------------
  getItems: async () => {
    const res = await axios.get(`${API_URL}/items`, { headers: getAuthHeader() });
    return res.data;
  },

  getItem: async (id) => {
    const res = await axios.get(`${API_URL}/items/${id}`, { headers: getAuthHeader() });
    return res.data;
  },

  createItem: async (itemData) => {
    const res = await axios.post(`${API_URL}/items`, itemData, { headers: getAuthHeader() });
    return res.data;
  },

  updateItem: async (id, itemData) => {
    const res = await axios.put(`${API_URL}/items/${id}`, itemData, { headers: getAuthHeader() });
    return res.data;
  },

  deleteItem: async (id) => {
    const res = await axios.delete(`${API_URL}/items/${id}`, { headers: getAuthHeader() });
    return res.data;
  },
};

export default api;