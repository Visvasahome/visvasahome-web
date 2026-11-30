/**
 * VisvasaHome Unified Backend API Client for Website
 * Direct connection to Render Gateway / Local Monolith
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://visvasahomebackend.onrender.com';

export function getAuthToken() {
  return localStorage.getItem('visvasa_auth_token') || '';
}

export function setAuthSession(token, user = null) {
  if (token) localStorage.setItem('visvasa_auth_token', token);
  if (user) localStorage.setItem('visvasa_user', JSON.stringify(user));
}

export function clearAuthSession() {
  localStorage.removeItem('visvasa_auth_token');
  localStorage.removeItem('visvasa_user');
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem('visvasa_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getCart() {
  try {
    const raw = localStorage.getItem('visvasa_cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCart(items) {
  localStorage.setItem('visvasa_cart', JSON.stringify(items));
  window.dispatchEvent(new Event('visvasa-cart-updated'));
}

export function addToCart(service) {
  const current = getCart();
  const existing = current.find(i => i.id === service.id);
  let updated;
  if (existing) {
    updated = current.map(i => i.id === service.id ? { ...i, qty: (i.qty || 1) + 1 } : i);
  } else {
    updated = [...current, { ...service, qty: 1 }];
  }
  saveCart(updated);
  return updated;
}

export function clearCart() {
  localStorage.removeItem('visvasa_cart');
  window.dispatchEvent(new Event('visvasa-cart-updated'));
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
  const token = getAuthToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);
    const res = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        success: false,
        error: data?.detail || data?.error || `Request failed (${res.status})`,
        status: res.status
      };
    }
    return data;
  } catch (err) {
    return {
      success: false,
      error: err.name === 'AbortError' ? 'Connection timeout' : err.message || 'Network error'
    };
  }
}

export const Api = {
  // ── Catalog ──────────────────────────────────────────────────────────────
  getCategories: async () => request('catalog/categories'),
  
  getServices: async (categoryId = null) => {
    const q = categoryId ? `?category_id=${encodeURIComponent(categoryId)}` : '';
    return request(`catalog/services${q}`);
  },

  getHomeLayout: async () => request('catalog/home-layout'),

  searchServices: async (query) => 
    request(`catalog/search?q=${encodeURIComponent(query)}`),

  // ── Authentication ───────────────────────────────────────────────────────
  sendOtp: async (phone, role = 'CUSTOMER') => 
    request('auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone: phone.startsWith('+91') ? phone : `+91${phone}`, role })
    }),

  verifyOtp: async (phone, otp) => 
    request('auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone: phone.startsWith('+91') ? phone : `+91${phone}`, otp })
    }),

  getMe: async () => request('auth/me'),

  // ── Bookings ─────────────────────────────────────────────────────────────
  createBooking: async (payload) => 
    request('bookings', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  getBookings: async () => request('bookings'),

  getBookingDetails: async (bookingId) => request(`bookings/${bookingId}`),

  // ── Location ─────────────────────────────────────────────────────────────
  getLocationSuggestions: async (query = '') => 
    request(`location/suggestions${query ? `?query=${encodeURIComponent(query)}` : ''}`),

  // ── Partner Onboarding ──────────────────────────────────────────────────
  applyPartner: async (payload) => 
    request('partners/apply', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
};

export default Api;
