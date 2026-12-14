let cachedCsrfToken = null;

export async function ensurePortalSession(forceRefresh = false) {
  if (cachedCsrfToken && !forceRefresh) {
    return cachedCsrfToken;
  }

  const res = await fetch('/api/auth/session', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error('Unable to establish an authenticated portal session.');
  }

  const data = await res.json();
  cachedCsrfToken = data.csrf || '';
  return cachedCsrfToken;
}

export async function authorizedRegistrationFetch(url, options = {}) {
  const csrf = await ensurePortalSession();

  const makeRequest = (token) =>
    fetch(url, {
      ...options,
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
        'X-ACES-CSRF': token,
      },
    });

  let res = await makeRequest(csrf);
  if (res.status === 401) {
    const refreshed = await ensurePortalSession(true);
    res = await makeRequest(refreshed);
  }
  return res;
}
