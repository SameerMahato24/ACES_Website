let cachedSession = null;

export async function ensurePortalSession(forceRefresh = false) {
  if (cachedSession?.token && cachedSession?.csrf && !forceRefresh) {
    return cachedSession;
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
  cachedSession = {
    token: data.token || '',
    csrf: data.csrf || '',
  };
  return cachedSession;
}

export async function authorizedRegistrationFetch(url, options = {}) {
  const session = await ensurePortalSession();

  const makeRequest = (sess) =>
    fetch(url, {
      ...options,
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
        ...(sess.token ? { Authorization: `Bearer ${sess.token}` } : {}),
        ...(sess.csrf ? { 'X-ACES-CSRF': sess.csrf } : {}),
      },
    });

  let res = await makeRequest(session);
  if (res.status === 401) {
    const refreshed = await ensurePortalSession(true);
    res = await makeRequest(refreshed);
  }
  return res;
}
