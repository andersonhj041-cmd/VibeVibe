import { API_BASE } from '../utils/constants.js';

class ApiError extends Error {
  constructor(code, message, status) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new ApiError(
      data?.error?.code || 'UNKNOWN_ERROR',
      data?.error?.message || 'Something went wrong',
      res.status
    );
  }

  return res.json();
}

export async function fetchTodos(search = '', filter = 'all') {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (filter && filter !== 'all') params.set('filter', filter);
  const qs = params.toString();
  return request(`${API_BASE}${qs ? '?' + qs : ''}`);
}

export async function createTodo(text) {
  return request(API_BASE, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
}

export async function updateTodo(id, updates) {
  return request(`${API_BASE}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

export async function deleteTodo(id) {
  return request(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
}
