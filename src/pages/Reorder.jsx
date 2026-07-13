import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { getOrders, getMenuItems } from '../data/mockData.js';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function Reorder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang, isRtl } = useT();
  const { addItem, setDrawerOpen, setOrderType, orderType } = useCart();
  const orders = useMemo(() => Array.isArray(getOrders(t, lang)) ? getOrders(t, lang) : [], [t, lang]);
  const menuItems = useMemo(() => Array.isArray(getMenuItems(t, lang)) ? getMenuItems(t, lang) : [], [t, lang]);
  const original = (orders || []).find((o) => o.id === id) || (orders || [])[0] || { id: '', date: '', type: '', items: [] };

  const orderTypes = [
    { id: 'dinein', label: t('cart.dinein'), icon: Icons.table },
    { id: 'pickup', label: t('cart.pickup'), icon: Icons.store },
    { id: 'delivery', label: t('cart.delivery'), icon: Icons.truck },
  ];

  const [lines, setLines] = useState(() =>
    (Array.isArray(original.items) ? original.items : []).map((it) => {
      const m = (menuItems || []).find((mi) => mi.name === it.name);
      return { id: it.name, name: it.name, qty: it.qty, price: it.price, image: m?.image || '', include: true, available: true, menuId: m?.id };
    })
  );

  const toggleInclude = (idx) => setLines((ls) => ls.map((l, i) => i === idx ? { ...l, include: !l.include } : l));
  const setQty = (idx, delta) => setLines((ls) => ls.map((l, i) => i === idx ? { ...l, qty: Math.max(1, l.qty + delta) } : l));

  const selected = lines.filter((l) => l.include && l.available);
  const subtotal = selected.reduce((s, l) => s + l.price * l.qty, 0);

  const addAll = () => {
    (selected || []).forEach((l) => addItem({ key: `${l.menuId || l.id}|reorder|${l.qty}`, id: l.menuId || l.id, name: l.name, image: l.image, variation: null, modifiers: [], note: `${t('reorder.eyebrowPrefix')} ${original.id}`, unitPrice: l.price, qty: l.qty }));
    setDrawerOpen(true);
    navigate('/');
  };

  return (
    <>
      <PageHeader eyebrow={`${t('reorder.eyebrowPrefix')} ${original.id}`} title={t('reorder.title')} subtitle={t('reorder.subtitle')}>
        <button onClick={() => navigate(-1)} className="btn-outline !py-2"><Icon d={isRtl ? Icons.chevronRight : Icons.chevronLeft} className="h-3.5 w-3.5" strokeWidth={2.5} />{t('common.back')}</button>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="card overflow-hidden">
            <div className="border-b-2 border-soot-900 bg-sun-100 px-6 py-4">
              <div className="font-display text-2xl uppercase">{t('reorder.itemsFrom')} {original.id}</div>
              <div className="text-xs font-bold text-soot-700 mt-1">{t('reorder.originallyOn')} {original.date}</div>
            </div>
            <ul className="divide-y-2 divide-soot-900">
              {(lines || []).map((l, idx) => (
                <li key={l.id} className={`flex gap-4 p-5 ${!l.include ? 'opacity-50' : ''}`}>
                  {l.image && <img src={l.image} alt={l.name} className="h-20 w-20 flex-shrink-0 rounded-2xl border-2 border-soot-900 object-cover" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-display text-lg uppercase">{l.name}</div>
                        <div className="text-sm font-bold text-ketchup-600">£{l.price.toFixed(2)} {t('common.eachShort')}</div>
                      </div>
                      <label className="flex cursor-pointer items-center gap-2 text-[10px] font-black uppercase tracking-wide text-soot-700">
                        <input type="checkbox" checked={l.include} onChange={() => toggleInclude(idx)} disabled={!l.available} className="h-4 w-4 accent-ketchup-600" />
                        {t('reorder.include')}
                      </label>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border-2 border-soot-900 bg-sun-100">
                        <button onClick={() => setQty(idx, -1)} disabled={!l.include} className="grid h-8 w-8 place-content-center rounded-full hover:bg-sun-300 disabled:opacity-40"><Icon d={Icons.minus} className="h-3 w-3" strokeWidth={2.5} /></button>
                        <span className="w-8 text-center text-sm font-black">{l.qty}</span>
                        <button onClick={() => setQty(idx, 1)} disabled={!l.include} className="grid h-8 w-8 place-content-center rounded-full hover:bg-sun-300 disabled:opacity-40"><Icon d={Icons.plus} className="h-3 w-3" strokeWidth={2.5} /></button>
                      </div>
                      <div className="font-display text-lg text-ketchup-600">£{(l.price * l.qty).toFixed(2)}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t-2 border-soot-900 bg-sun-100 px-6 py-3 text-xs font-bold">
              {t('reorder.wantNew')} <Link to="/" className="text-ketchup-600 underline">{t('reorder.browseFull')}</Link>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="card p-5">
              <div className="label">{t('cart.orderType')}</div>
              <div className="grid grid-cols-3 gap-2">
                {orderTypes.map((ty) => (
                  <button key={ty.id} onClick={() => setOrderType(ty.id)} className={`flex flex-col items-center gap-1 rounded-2xl border-2 border-soot-900 px-2 py-3 text-[10px] font-black uppercase tracking-wide ${orderType === ty.id ? 'bg-sun-400 shadow-chunky-sm' : 'bg-white hover:bg-sun-100'}`}>
                    <Icon d={ty.icon} className="h-4 w-4" strokeWidth={2.5} />{ty.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="card p-5">
              <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('reorder.summary')}</div>
              <div className="flex items-center justify-between text-sm font-medium"><span>{selected.length} {selected.length === 1 ? t('common.item') : t('common.items')}</span><span>£{subtotal.toFixed(2)}</span></div>
              <div className="flex items-center justify-between text-sm font-medium"><span>{t('reorder.estimatedTax')}</span><span>£{(subtotal * 0.20).toFixed(2)}</span></div>
              <div className="mt-3 flex items-center justify-between rounded-2xl border-2 border-soot-900 bg-sun-300 px-4 py-2"><span className="font-display text-base uppercase">{t('common.total')}</span><span className="font-display text-2xl">£{(subtotal * 1.20).toFixed(2)}</span></div>
              <button onClick={addAll} disabled={selected.length === 0} className="btn-red mt-5 w-full !py-3 disabled:opacity-50 disabled:cursor-not-allowed">{t('reorder.addToCart')} →</button>
              <p className="mt-2 text-center text-[10px] font-black uppercase tracking-widest text-soot-700">{t('reorder.reviewPay')}</p>
            </div>

            <div className="card p-5 bg-sun-100">
              <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('reorder.headsUp')}</div>
              <ul className="mt-3 space-y-2 text-xs font-medium">
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-lettuce flex-shrink-0" strokeWidth={3} />{t('reorder.pricesChanged')}</li>
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-lettuce flex-shrink-0" strokeWidth={3} />{t('reorder.unavailableSkipped')}</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
