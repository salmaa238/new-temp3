import { apiGet } from './client.js';

export async function loadRestaurantData(lang = 'en') {
  try {
    const json = await apiGet('/restaurant', { lang });
    return json?.data ?? null;
  } catch (_) {
    return null;
  }
}

export async function loadMenuData(lang = 'en') {
  try {
    const json = await apiGet('/menu', { lang });
    return json?.data ?? null;
  } catch (_) {
    return null;
  }
}

export async function loadCategoriesData(lang = 'en') {
  try {
    const json = await apiGet('/categories', { lang });
    return json?.data ?? null;
  } catch (_) {
    return null;
  }
}
