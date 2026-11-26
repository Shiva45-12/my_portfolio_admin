// Base API Client fetching from environment variable VITE_API_BASE_URL
const DEFAULT_API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Universal API Request Helper
 * @param {string} endpoint - API route e.g. '/auth/login'
 * @param {object} options - Fetch options
 * @returns {Promise<any>}
 */
export async function apiRequest(endpoint, options = {}) {
  const token =
    localStorage.getItem('shiva_admin_token') ||
    sessionStorage.getItem('shiva_admin_token');

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  // If body is FormData (e.g. file uploads), remove Content-Type so browser sets boundary
  if (options.body instanceof FormData) {
    delete headers['Content-Type'];
  }

  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  let url = `${DEFAULT_API_URL}${cleanEndpoint}`;

  try {
    let response;
    try {
      response = await fetch(url, {
        ...options,
        headers,
      });
    } catch (networkErr) {
      // Smart Fallback for port 5001 if port 5000 was in use on Windows
      if (DEFAULT_API_URL.includes(':5000')) {
        const fallbackBase = DEFAULT_API_URL.replace(':5000', ':5001');
        response = await fetch(`${fallbackBase}${cleanEndpoint}`, {
          ...options,
          headers,
        });
      } else {
        throw networkErr;
      }
    }

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage =
        data?.message || data?.errors || `Request failed with status ${response.status}`;

      // Auto logout on 401 Unauthorized (invalid or expired token)
      if (response.status === 401 && !endpoint.includes('/login')) {
        localStorage.removeItem('shiva_admin_auth');
        localStorage.removeItem('shiva_admin_token');
        localStorage.removeItem('shiva_admin_user');
        sessionStorage.removeItem('shiva_admin_auth');
        sessionStorage.removeItem('shiva_admin_token');
        sessionStorage.removeItem('shiva_admin_user');
        window.location.href = '/login';
      }

      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    throw error;
  }
}

export default apiRequest;
