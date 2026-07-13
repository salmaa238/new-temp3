import { apiFetchSync } from '../api/client.js';

function getApiPayload(payload) {
  if (!payload || typeof payload !== 'object') return null;
  if (payload.data !== undefined) return payload.data;
  return payload;
}

function getApiList(payload, keys = []) {
  const data = getApiPayload(payload);
  if (Array.isArray(data)) return data;
  if (data && typeof data === 'object') {
    for (const key of keys) {
      if (Array.isArray(data[key])) return data[key];
    }
  }
  return [];
}

function getApiObject(payload) {
  const data = getApiPayload(payload);
  if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  return {};
}

export function getRestaurant(lang = 'en') {
  const payload = apiFetchSync('/restaurant', { lang });
  const data = getApiObject(payload);
  const fallback = {
    en: {
      name: 'Bolt Burger',
      tagline: 'Big Burger Energy',
      address: '88 Brick Lane, London E1 6RL',
      hoursLabels: ['Mon – Thu', 'Fri – Sat', 'Sunday'],
      hoursTimes: ['12pm – 11pm', '12pm – 2am', '12pm – 10pm'],
    },
    ar: {
      name: 'بولت برجر',
      tagline: 'طاقة البرجر الكبير',
      address: '٨٨ شارع بريك لين، لندن E1 6RL',
      hoursLabels: ['الإثنين – الخميس', 'الجمعة – السبت', 'الأحد'],
      hoursTimes: ['١٢ظ – ١١م', '١٢ظ – ٢ص', '١٢ظ – ١٠م'],
    },
  };
  const entry = fallback[lang] || fallback.en;
  const hours = Array.isArray(data.hours)
    ? data.hours.map((h) => (typeof h === 'string' ? { day: h, time: '' } : h))
    : entry.hoursLabels.map((day, idx) => ({ day, time: entry.hoursTimes[idx] }));

  return {
    phone: data.phone || data.contact_phone || '+44 20 8123 4567',
    email: data.email || data.contact_email || 'eat@boltburger.com',
    heroImage: data.hero_image || data.heroImage || data.image || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=80',
    ambientImage: data.ambient_image || data.ambientImage || 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=1400&q=80',
    name: data.name || data.restaurant_name || data.title || entry.name,
    tagline: data.tagline || data.description || entry.tagline,
    address: data.address || data.location?.address || entry.address,
    hours,
  };
}

export function getCategories(lang = 'en') {
  const payload = apiFetchSync('/categories', { lang });
  const data = getApiList(payload, ['items', 'categories', 'data']);
  if (Array.isArray(data) && data.length) {
    return data.map((item) => ({
      id: item.id || item.slug || item.name || item.title,
      tKey: item.tKey || item.key || item.slug || item.name || item.title,
      emoji: item.emoji || item.icon || '',
    }));
  }
  return [
    { id: 'burgers', tKey: 'categories.burgers', emoji: '🍔' },
    { id: 'chicken', tKey: 'categories.chicken', emoji: '🍗' },
    { id: 'sides', tKey: 'categories.sides', emoji: '🍟' },
    { id: 'shakes', tKey: 'categories.shakes', emoji: '🥤' },
    { id: 'sweets', tKey: 'categories.sweets', emoji: '🍰' },
    { id: 'deals', tKey: 'categories.deals', emoji: '⚡' },
  ];
}

export const categories = getCategories();

const menuRaw = [
  {
    id: 'm1', categoryId: 'burgers',
    en: { name: 'Classic Smash', description: 'Double smashed patty, american cheese, pickles, Bolt sauce.' },
    ar: { name: 'سماش كلاسيك', description: 'بتي مهروسة مزدوجة، جبنة أمريكية، مخلل، صلصة بولت.' },
    price: 8.5, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.bestseller'],
    variationKeys: [{ key: 'sz.single', delta: 0 }, { key: 'sz.double', delta: 3 }, { key: 'sz.triple', delta: 6 }],
    modifierKeys: [{ key: 'add.cheese', price: 1 }, { key: 'add.bacon', price: 2 }, { key: 'add.egg', price: 1.5 }],
  },
  {
    id: 'm2', categoryId: 'burgers',
    en: { name: 'Hot Mess', description: 'Spicy double smash, pepper jack, jalapeños, Bolt fire sauce.' },
    ar: { name: 'هوت ميس', description: 'سماش مزدوج حار، جبنة بيبر جاك، هالابينو، صلصة بولت الحارة.' },
    price: 10, image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.spicy', 'tags.bestseller'],
    variationKeys: [{ key: 'sz.single', delta: 0 }, { key: 'sz.double', delta: 3 }],
  },
  {
    id: 'm3', categoryId: 'burgers',
    en: { name: 'Garden Glory (Vegan)', description: 'Charred mushroom patty, cashew cheese, smoked tomato.' },
    ar: { name: 'غاردن غلوري (نباتي)', description: 'بتي فطر مشوي، جبنة كاجو، طماطم مدخّنة.' },
    price: 9, image: 'https://images.unsplash.com/photo-1525059696034-4967a729002e?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.vegan', 'tags.new'],
  },
  {
    id: 'm4', categoryId: 'chicken',
    en: { name: 'Crispy Chick Sandwich', description: 'Buttermilk chicken thigh, slaw, pickles, honey hot.' },
    ar: { name: 'ساندويتش دجاج كرسبي', description: 'فخذ دجاج بالحليب، كولسلو، مخلل، صلصة العسل الحارة.' },
    price: 9.5, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.bestseller'],
  },
  {
    id: 'm5', categoryId: 'chicken',
    en: { name: 'Nashville Hot Tenders', description: 'Three buttermilk tenders, dripping in hot oil.' },
    ar: { name: 'تندرز ناشفيل الحار', description: 'ثلاث قطع دجاج بالحليب، مع زيت حار.' },
    price: 7.5, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.spicy'],
  },
  {
    id: 'm6', categoryId: 'sides',
    en: { name: 'Bolt Fries', description: 'Hand-cut, twice fried, sea salt, ranch dust.' },
    ar: { name: 'بطاطس بولت', description: 'مقطعة يدوياً، مقلية مرتين، ملح بحر، توابل الرانش.' },
    price: 4, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    tagKeys: [],
  },
  {
    id: 'm7', categoryId: 'sides',
    en: { name: 'Loaded Tots', description: 'Tater tots, melted cheddar, bacon bits, spring onion.' },
    ar: { name: 'تاتر تتس محشوّ', description: 'تاتر تتس، جبنة شيدر سائحة، قطع لحم مقدد، بصل أخضر.' },
    price: 6.5, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.loaded'],
  },
  {
    id: 'm8', categoryId: 'shakes',
    en: { name: 'Cookies & Cream Shake', description: 'Vanilla, smashed oreos, whipped cream, cherry.' },
    ar: { name: 'كوكيز آند كريم شيك', description: 'فانيلا، بسكويت أوريو مهروس، كريمة مخفوقة، كرز.' },
    price: 5.5, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.bestseller'],
  },
  {
    id: 'm9', categoryId: 'shakes',
    en: { name: 'Salted Caramel Shake', description: 'Vanilla, caramel, sea salt, pretzel crumble.' },
    ar: { name: 'سولتد كراميل شيك', description: 'فانيلا، كراميل، ملح بحر، قطع بريتزل.' },
    price: 6, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    tagKeys: [],
  },
  {
    id: 'm10', categoryId: 'sweets',
    en: { name: 'Deep-Fried Cheesecake', description: 'Battered NY cheesecake, dusted sugar, berry coulis.' },
    ar: { name: 'تشيز كيك مقلي', description: 'تشيز كيك نيويوركي مغطّى بالبقسماط، سكر بودرة، صلصة التوت.' },
    price: 7, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.limited'],
  },
  {
    id: 'm11', categoryId: 'deals',
    en: { name: 'Bolt Combo', description: 'Any single burger + fries + shake. Save 25%.' },
    ar: { name: 'كومبو بولت', description: 'أي برجر مفرد + بطاطس + ميلك شيك. وفّر ٢٥٪.' },
    price: 14, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.bestseller', 'tags.loaded'],
  },
  {
    id: 'm12', categoryId: 'deals',
    en: { name: 'Friends Pack (4)', description: 'Four smash burgers, two large fries, four sodas.' },
    ar: { name: 'حزمة الأصدقاء (٤)', description: 'أربعة برجر، بطاطس كبير اثنان، أربع صودا.' },
    price: 45, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.loaded'],
  },
];

const szEn = { 'sz.single': 'Single', 'sz.double': 'Double', 'sz.triple': 'Triple' };
const szAr = { 'sz.single': 'مفرد', 'sz.double': 'مزدوج', 'sz.triple': 'ثلاثي' };
const addEn = { 'add.cheese': 'Extra cheese', 'add.bacon': 'Bacon', 'add.egg': 'Fried egg' };
const addAr = { 'add.cheese': 'جبنة إضافية', 'add.bacon': 'لحم مقدد', 'add.egg': 'بيضة مقلية' };
const get = (m, k) => m[k] || k;

export function getMenuItems(t, lang = 'en') {
  const payload = apiFetchSync('/menu', { lang });
  const data = getApiList(payload, ['items', 'menu', 'data']);
  if (Array.isArray(data) && data.length) {
    return data.map((item) => ({
      id: item.id || item.slug || item.name || item.title,
      categoryId: item.category_id || item.categoryId || item.category || item.category_slug || item.slug,
      name: item.name || item.title || item.display_name || '',
      description: item.description || item.details || item.summary || '',
      price: item.price || item.amount || item.unit_price || 0,
      image: item.image || item.image_url || item.thumbnail || '',
      tags: Array.isArray(item.tags) ? item.tags.map((tag) => tag?.name || tag || '') : [],
      variations: Array.isArray(item.variations) ? item.variations.map((variation) => ({ name: variation?.name || '', delta: variation?.delta || 0 })) : [],
      modifiers: Array.isArray(item.modifiers) ? item.modifiers.map((modifier) => ({ name: modifier?.name || '', price: modifier?.price || 0 })) : [],
    }));
  }

  return (menuRaw || []).map((m) => {
    const loc = m?.[lang] || m?.en || {};
    return {
      id: m.id, categoryId: m.categoryId, name: loc.name || '', description: loc.description || '',
      price: m.price, image: m.image,
      tags: Array.isArray(m.tagKeys) ? m.tagKeys.map((k) => t(k)) : [],
      variations: Array.isArray(m.variationKeys) ? m.variationKeys.map((v) => ({ name: lang === 'ar' ? get(szAr, v.key) : get(szEn, v.key), delta: v.delta })) : [],
      modifiers: Array.isArray(m.modifierKeys) ? m.modifierKeys.map((mod) => ({ name: lang === 'ar' ? get(addAr, mod.key) : get(addEn, mod.key), price: mod.price })) : [],
    };
  });
}

export const mockOrders = [
  {
    id: 'BB-2041', date: '2026-05-12', statusKey: 'orders.delivered',
    total: 32.5, typeKey: 'cart.delivery',
    items: [
      { ref: 'm1', fallback: 'Classic Smash', qty: 2, price: 8.5 },
      { ref: 'm6', fallback: 'Bolt Fries', qty: 1, price: 4 },
      { ref: 'm8', fallback: 'Cookies & Cream Shake', qty: 1, price: 5.5 },
    ],
  },
  {
    id: 'BB-2032', date: '2026-05-03', statusKey: 'orders.cancelled',
    total: 6.5, typeKey: 'cart.pickup',
    items: [{ ref: 'm7', fallback: 'Loaded Tots', qty: 1, price: 6.5 }],
  },
  {
    id: 'BB-2014', date: '2026-04-22', statusKey: 'orders.delivered',
    total: 45, typeKey: 'cart.delivery',
    items: [{ ref: 'm12', fallback: 'Friends Pack (4)', qty: 1, price: 45 }],
  },
];

export function getOrders(t, lang = 'en') {
  const payload = apiFetchSync('/orders', { lang });
  const data = getApiList(payload, ['orders', 'items', 'data']);
  if (Array.isArray(data) && data.length) {
    return data.map((order) => ({
      id: order.id || order.order_id || '',
      date: order.date || order.created_at || '',
      status: order.status || order.status_label || '',
      total: order.total || order.amount || 0,
      type: order.type || order.order_type || '',
      items: Array.isArray(order.items) ? order.items.map((item) => ({
        id: item.id || '',
        name: item.name || item.title || '',
        qty: item.qty || item.quantity || 1,
        price: item.price || item.amount || 0,
      })) : [],
    }));
  }
  return [];
}

export const mockAddressesBase = [
  { id: 'a1', isDefault: true, en: { label: 'Home', line1: '12 Hanbury Street, Flat 4', city: 'London', zip: 'E1 5HZ' }, ar: { label: 'المنزل', line1: '١٢ شارع هانبري، شقة ٤', city: 'لندن', zip: 'E1 5HZ' } },
  { id: 'a2', isDefault: false, en: { label: 'Work', line1: '180 Borough High St', city: 'London', zip: 'SE1 1LH' }, ar: { label: 'العمل', line1: '١٨٠ شارع برو هاي', city: 'لندن', zip: 'SE1 1LH' } },
];

export function getAddresses(lang = 'en') {
  const payload = apiFetchSync('/addresses', { lang });
  const data = getApiList(payload, ['addresses', 'items', 'data']);
  if (Array.isArray(data) && data.length) {
    return data.map((address) => ({
      id: address.id || address.address_id || '',
      isDefault: Boolean(address.isDefault || address.is_default || address.default),
      label: address.label || address.name || '',
      line1: address.line1 || address.address_line_1 || '',
      city: address.city || '',
      zip: address.zip || address.postal_code || '',
    }));
  }
  return [];
}

export const mockBookingsBase = [
  { id: 'BB-RES-101', date: '2026-05-23', time: '8:00 PM', party: 4, statusKey: 'bookings.confirmed', en: { notes: 'Window booth.' }, ar: { notes: 'جلسة بجانب النافذة.' } },
  { id: 'BB-RES-088', date: '2026-04-30', time: '9:30 PM', party: 2, statusKey: 'bookings.completed', en: { notes: '' }, ar: { notes: '' } },
  { id: 'BB-RES-072', date: '2026-03-15', time: '7:00 PM', party: 6, statusKey: 'bookings.cancelled', en: { notes: 'Birthday — cake.' }, ar: { notes: 'عيد ميلاد — كعكة.' } },
];

export function getBookings(t, lang = 'en') {
  const payload = apiFetchSync('/bookings', { lang });
  const data = getApiList(payload, ['bookings', 'items', 'data']);
  if (Array.isArray(data) && data.length) {
    return data.map((booking) => ({
      id: booking.id || booking.booking_id || '',
      date: booking.date || booking.booking_date || '',
      time: booking.time || booking.booking_time || '',
      party: booking.party || booking.guests || 0,
      status: booking.status || booking.status_label || '',
      notes: booking.notes || booking.note || '',
    }));
  }
  return [];
}

export const tables = Array.from({ length: 14 }, (_, i) => ({
  id: `B${(i + 1).toString().padStart(2, '0')}`,
  seats: [2, 4, 4, 6][i % 4],
  status: i === 1 || i === 6 ? 'occupied' : 'available',
}));

export const reviews = {
  en: [
    { author: 'Sarah K.', quote: "This is the burger I think about at 3am. Worth every calorie.", stars: 5 },
    { author: 'Marco D.', quote: "Smash done right. Sauce game on point. Fries are insane.", stars: 5 },
    { author: 'Aisha R.', quote: "Vegan option is actually fire. Husband ordered three.", stars: 5 },
  ],
  ar: [
    { author: 'سارة ك.', quote: 'هذا البرجر الذي أفكر فيه الساعة ٣ صباحاً. يستحق كل سعرة.', stars: 5 },
    { author: 'ماركو د.', quote: 'سماش بطريقة صحيحة. الصلصة ممتازة. البطاطس مجنونة.', stars: 5 },
    { author: 'عائشة ر.', quote: 'الخيار النباتي ممتاز فعلاً. زوجي طلب ثلاثة.', stars: 5 },
  ],
};
