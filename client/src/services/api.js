export const API_BASE = import.meta.env.VITE_API_BASE_URL || window.location.origin + '/';

async function request(path, options = {}) {
  const res = await fetch(API_BASE.replace(/\/$/, '') + path, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers||{}) },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  if (!res.ok) throw new Error(await res.text());
  return res.status === 204 ? null : res.json();
}

export const VehiculesAPI = {
  list: () => request('/api/vehicules'),
  get: (id) => request('/api/vehicules/' + id),
  create: (payload) => request('/api/vehicules', { method: 'POST', body: payload }),
  update: (id, payload) => request('/api/vehicules/' + id, { method: 'PUT', body: payload }),
  remove: (id) => request('/api/vehicules/' + id, { method: 'DELETE' }),
};
