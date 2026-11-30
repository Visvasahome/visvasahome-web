/**
 * VisvasaHome Unified Backend API Client for Website
 * Direct connection to Render Gateway / Local Monolith
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://visvasahomebackend.onrender.com';

async function request(path, options = {}) {
  const url = `${API_BASE_URL.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;

  const headers = {
    'Content-Type': 'application/json',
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
