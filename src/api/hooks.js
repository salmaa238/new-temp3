import { useCallback, useEffect, useState } from 'react';
import { apiGet } from './client.js';
import { useT } from '../i18n/LanguageContext.jsx';
import { readRestaurantCache, writeRestaurantCache } from './restaurant-cache.js';
import { applyThemeFromRestaurant } from './theme.js';

function useApiResource(path, { deps = [], enabled = true, skip = false, pollMs = 0 } = {}) {
  const { lang } = useT();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    if (skip || !enabled || !path) return;
    setLoading(true);
    setError(null);
    try {
      const json = await apiGet(path, { lang });
      setData(json?.data ?? null);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [path, lang, enabled, skip]);

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, lang, enabled, skip, ...deps]);

  useEffect(() => {
    if (!pollMs || skip || !enabled || !path) return;
    let cancelled = false;
    const tick = async () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      try {
        const json = await apiGet(path, { lang });
        if (!cancelled) setData(json?.data ?? null);
      } catch (_) {
        // ignore polling errors
      }
    };
    const id = setInterval(tick, pollMs);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [path, lang, enabled, skip, pollMs]);

  return { data, loading, error, reload };
}

export function useRestaurant() {
  const { lang } = useT();
  const [data, setData] = useState(() => readRestaurantCache());
  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setError(null);
    if (!data) setLoading(true);
    try {
      const json = await apiGet('/restaurant', { lang });
      const payload = json?.data ?? null;
      if (payload) {
        setData(payload);
        writeRestaurantCache(payload);
        applyThemeFromRestaurant(payload);
      }
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return { data, loading, error, reload };
}

export const useCategories = () => useApiResource('/categories');
export const useMenu = () => useApiResource('/menu');
export const useOffers = () => useApiResource('/offers');
export const useTables = () => useApiResource('/tables');
export const useBookings = ({ skip } = {}) => useApiResource('/bookings', { skip });
export const useAddresses = ({ skip } = {}) => useApiResource('/addresses', { skip });
export const useOrders = ({ skip, pollMs } = {}) => useApiResource('/orders', { skip, pollMs });
export const useMe = ({ skip } = {}) => useApiResource('/me', { skip });

export const api = {
  register: (body) => apiGet('/auth/register', { body })
};
