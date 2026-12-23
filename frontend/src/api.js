const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = data.message || `Request failed with status ${response.status}`;
    throw new Error(message);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),

  getMotorcycles: ({ category, search } = {}) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.set('category', category);
    if (search && search.trim()) params.set('search', search.trim());
    const qs = params.toString();
    return request(`/motorcycles${qs ? `?${qs}` : ''}`);
  },

  createMotorcycle: (payload) =>
    request('/motorcycles', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateMotorcycle: (id, payload) =>
    request(`/motorcycles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteMotorcycle: (id) =>
    request(`/motorcycles/${id}`, {
      method: 'DELETE',
    }),

  getTestRides: () => request('/test-rides'),

  createTestRide: (payload) =>
    request('/test-rides', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateTestRideStatus: (id, status) =>
    request(`/test-rides/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  deleteTestRide: (id) =>
    request(`/test-rides/${id}`, {
      method: 'DELETE',
    }),

  getInquiries: () => request('/inquiries'),

  createInquiry: (payload) =>
    request('/inquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
