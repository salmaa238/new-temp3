const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const RESTAURANT_TOKEN = import.meta.env.VITE_RESTAURANT_TOKEN || '';

function buildUrl(path, { lang } = {}) {
  let url = BASE_URL + path;
  if (lang) {
    url += (url.includes('?') ? '&' : '?') + 'lang=' + encodeURIComponent(lang);
  }
  return url;
}

export function apiFetchSync(path, { lang } = {}) {
  if (!BASE_URL || !RESTAURANT_TOKEN) return null;

  const xhr = new XMLHttpRequest();
  xhr.open('GET', buildUrl(path, { lang }), false);
  xhr.setRequestHeader('Accept', 'application/json');
  xhr.setRequestHeader('X-Restaurant-Token', RESTAURANT_TOKEN);
  xhr.send(null);

  if (xhr.status < 200 || xhr.status >= 300) return null;

  try {
    return JSON.parse(xhr.responseText);
  } catch (_) {
    return null;
  }
}

export async function apiFetch(path, { method = 'GET', body, headers = {}, lang } = {}) {
  if (!BASE_URL) throw new Error('VITE_API_BASE_URL is not set');
  if (!RESTAURANT_TOKEN) throw new Error('VITE_RESTAURANT_TOKEN is not set');

  const finalHeaders = {
    Accept: 'application/json',
    'X-Restaurant-Token': RESTAURANT_TOKEN,
    ...headers,
  };

  const init = { method, headers: finalHeaders };
  if (body !== undefined && body !== null) {
    finalHeaders['Content-Type'] = 'application/json';
    init.body = typeof body === 'string' ? body : JSON.stringify(body);
  }

  const res = await fetch(buildUrl(path, { lang }), init);
  const text = await res.text();
  let json = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch (_) {
      // leave as null
    }
  }

  if (!res.ok) {
    throw new Error((json && json.message) || `${method} ${path} failed (${res.status})`);
  }

  return json;
}

export const apiGet = (path, opts) => apiFetch(path, { ...opts, method: 'GET' });
