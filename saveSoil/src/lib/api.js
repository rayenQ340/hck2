const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const FILE_BASE_URL = API_URL.replace(/\/api\/?$/, '');

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}

async function requestFormData(path, { method = 'POST', formData, token } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { method, headers, body: formData });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

export const api = {
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: (token) => request('/auth/me', { token }),
  admin: {
    listUsers: (token) => request('/admin/users', { token }),
    updateRole: (id, role, token) =>
      request(`/admin/users/${id}/role`, { method: 'PATCH', body: { role }, token }),
    deleteUser: (id, token) =>
      request(`/admin/users/${id}`, { method: 'DELETE', token }),
  },
  waste: {
    create: (formData, token) => requestFormData('/waste', { formData, token }),
    createJson: (payload, token) =>
      request('/waste', { method: 'POST', body: payload, token }),
    listMine: (token) => request('/waste/mine', { token }),
    listAll: (token, source) =>
      request(`/waste${source ? `?source=${source}` : ''}`, { token }),
    updateStatus: (id, status, token) =>
      request(`/waste/${id}/status`, { method: 'PATCH', body: { status }, token }),
    remove: (id, token) => request(`/waste/${id}`, { method: 'DELETE', token }),
  },
};

export const WASTE_TYPES = [
  { value: 'sharps', label: 'Sharps (needles, blades)' },
  { value: 'infectious', label: 'Infectious' },
  { value: 'pathological', label: 'Pathological' },
  { value: 'pharmaceutical', label: 'Pharmaceutical' },
  { value: 'chemical', label: 'Chemical' },
  { value: 'radioactive', label: 'Radioactive' },
  { value: 'general', label: 'General medical' },
];

export const ROLES = {
  USER: 'user',
  CLINIQUE: 'clinique',
  ADMIN: 'admin',
};
