const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

// --- Token ---
export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
}
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// --- User ---
export function setUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user || null));
}
export function getUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
export function removeUser() {
  localStorage.removeItem(USER_KEY);
}

// --- Helper gabungan ---
export function setSession({ token, user }) {
  setToken(token);
  setUser(user);
}
export function clearSession() {
  removeToken();
  removeUser();
}
