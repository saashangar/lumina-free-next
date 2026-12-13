const ACCESS = 'saas_starter_access';
const REFRESH = 'saas_starter_refresh';

function safe<T>(fn: () => T, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    return fn();
  } catch {
    return fallback;
  }
}

export function getAccessToken(): string | null {
  return safe(() => localStorage.getItem(ACCESS), null);
}

export function getRefreshToken(): string | null {
  return safe(() => localStorage.getItem(REFRESH), null);
}

export function setTokens(access: string, refresh: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ACCESS, access);
  localStorage.setItem(REFRESH, refresh);
}

export function clearTokens() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(ACCESS);
  localStorage.removeItem(REFRESH);
}
