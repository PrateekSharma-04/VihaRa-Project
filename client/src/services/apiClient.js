// Base URL of the VihaRa API; empty means the site uses its local data
const BASE_URL = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");
const TIMEOUT_MS = 8000;

export const isApiEnabled = BASE_URL !== "";

// Answers already received, so pages do not ask for the same thing again
const cache = new Map();

const request = async (path) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const body = await response.json().catch(() => null);

  if (!response.ok || body === null) {
    throw new Error(body?.error?.message || `Request failed (${response.status})`);
  }

  return body;
};

export const apiGet = (path) => {
  if (!cache.has(path)) {
    const pending = request(path).catch((error) => {
      // Failures are not kept, so the next call tries again
      cache.delete(path);
      throw error;
    });
    cache.set(path, pending);
  }

  return cache.get(path);
};
