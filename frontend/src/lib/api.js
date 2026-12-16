/**
 * Centralized API client for Ansul.exe.
 * Uses VITE_API_BASE_URL from environment configuration without hardcoded URLs.
 */

const RAW_BASE = import.meta.env.VITE_API_BASE_URL?.trim() || '';
export const API_BASE_URL = RAW_BASE.replace(/\/+$/, '');
export const isApiConfigured = Boolean(API_BASE_URL);

const REQUEST_TIMEOUT_MS = 8000;

async function requestJson(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('Backend API URL (VITE_API_BASE_URL) is not configured.');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });

    let data = null;
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      data = await response.json();
    }

    if (!response.ok) {
      const errorMessage =
        (data && typeof data.error === 'string' && data.error) ||
        `Request failed with status ${response.status}`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out while waiting for the backend server.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function checkHealth() {
  const startedAt = performance.now();
  const data = await requestJson('/health', { method: 'GET' });
  const latencyMs = Math.round(performance.now() - startedAt);
  return { ...data, latencyMs };
}

export async function fetchCertificates() {
  const data = await requestJson('/api/certificates', { method: 'GET' });
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format from certificates endpoint.');
  }
  return data;
}

export async function submitContactForm(payload) {
  const data = await requestJson('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  if (!data || data.success !== true) {
    throw new Error(data?.error || 'Backend did not confirm message delivery.');
  }
  return data;
}
