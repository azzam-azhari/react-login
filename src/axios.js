import axios from 'axios';
import { getToken } from './utils/storage.js';

/**
 * Konfigurasi axios instance
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/mock-api',
  timeout: 15000,
});

// Tambah Authorization header jika ada token
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * ========== MOCK API (tanpa backend) ==========
 * Aktif jika VITE_USE_API_MOCK !== 'false'
 */
const USE_MOCK = (import.meta.env.VITE_USE_API_MOCK ?? 'true') !== 'false';
const MOCK_USERS_KEY = 'mock_users_db';

// Helper: load & save mock users dari/ke localStorage
function loadMockUsers() {
  try {
    return JSON.parse(localStorage.getItem(MOCK_USERS_KEY)) || [];
  } catch {
    return [];
  }
}
function saveMockUsers(users) {
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
}

/**
 * Fungsi login/register/profile universal.
 * - Jika USE_MOCK true → pakai in-memory (localStorage) mock
 * - Jika USE_MOCK false → call endpoint backend nyata
 */

export async function loginApi({ email, password }) {
  if (USE_MOCK) {
    await delay(500);
    const users = loadMockUsers();
    const found = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
    if (!found || found.password !== password) {
      const err = new Error('Email atau password salah');
      err.status = 401;
      throw err;
    }
    const token = `mock-${btoa(`${found.email}:${Date.now()}`)}`;
    const { password: _pwd, ...user } = found;
    return { token, user };
  }

  const { data } = await api.post('/auth/login', { email, password });
  return data; // expect { token, user }
}

export async function registerApi({ name, email, password }) {
  if (USE_MOCK) {
    await delay(600);
    const users = loadMockUsers();
    const exists = users.some((u) => u.email.toLowerCase() === String(email).toLowerCase());
    if (exists) {
      const err = new Error('Email sudah terdaftar');
      err.status = 409;
      throw err;
    }
    const newUser = { id: cryptoRandom(), name, email, password };
    users.push(newUser);
    saveMockUsers(users);

    const token = `mock-${btoa(`${newUser.email}:${Date.now()}`)}`;
    const { password: _pwd, ...user } = newUser;
    return { token, user };
  }

  const { data } = await api.post('/auth/register', { name, email, password });
  return data; // expect { token, user }
}

export async function profileApi() {
  if (USE_MOCK) {
    await delay(300);
    const token = getToken();
    if (!token) {
      const err = new Error('Unauthorized');
      err.status = 401;
      throw err;
    }
    // Di mock kita tidak decode token; ambil user pertama sekadar contoh
    const users = loadMockUsers();
    if (!users.length) {
      const err = new Error('User tidak ditemukan');
      err.status = 404;
      throw err;
    }
    const { password: _pwd, ...user } = users[0];
    return { user };
  }

  const { data } = await api.get('/me');
  return data; // expect { user }
}

// utils lokal
function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}
function cryptoRandom() {
  if (window.crypto?.getRandomValues) {
    const arr = new Uint32Array(2);
    window.crypto.getRandomValues(arr);
    return `id_${arr[0].toString(16)}${arr[1].toString(16)}`;
  }
  return `id_${Math.random().toString(16).slice(2)}`;
}

export default api;
