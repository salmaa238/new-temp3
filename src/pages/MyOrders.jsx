import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { getOrders } from '../data/mockData.js';
import { useT } from '../i18n/LanguageContext.jsx';

export default function MyOrders() {
  const { t, lang } = useT();
  const orders = useMemo(() => Array.isArray(getOrders(t, lang)) ? getOrders(t, lang) : [], [t, lang]);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? (orders || []) : (orders || []).filter((o) => filter === 'delivered' ? o.status === t('orders.delivered') : o.status === t('orders.cancelled'));

  return (
    <>
      <PageHeader eyebrow={t('orders.eyebrow')} title={t('orders.title')} subtitle={t('orders.subtitle')} />
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { id: 'all', label: t('orders.all') },
            { id: 'delivered', label: t('orders.delivered') },
            { id: 'cancelled', label: t('orders.cancelled') },
          ].map((f) => (
            <button key={f.id} onClick={() => setFilter(f.id)} className={`rounded-full border-2 border-soot-900 px-4 py-2 text-xs font-black uppercase ${filter === f.id ? 'bg-sun-400' : 'bg-white hover:bg-sun-100'}`}>
              {f.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="mx-auto grid h-16 w-16 place-content-center rounded-full border-2 border-soot-900 bg-sun-300 text-4xl">🍔</div>
            <div className="mt-4 font-display text-2xl uppercase">{t('orders.noneTitle')}</div>
            <p className="mt-2 text-sm text-soot-700">{t('orders.noneSub')}</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {filtered.map((o) => {
              const open = expanded === o.id;
              return (
                <li key={o.id} className="card overflow-hidden">
                  <button onClick={() => setExpanded(open ? null : o.id)} className="flex w-full flex-wrap items-center justify-between gap-4 p-5 text-start hover:bg-sun-100">
                    <div className="flex items-center gap-4">
                      <div className="grid h-14 w-14 place-content-center rounded-2xl border-2 border-soot-900 bg-sun-300"><Icon d={o.type === t('cart.delivery') ? Icons.truck : Icons.store} className="h-6 w-6" strokeWidth={2.5} /></div>
                      <div>
                        <div className="font-display text-xl text-soot-900">{o.id}</div>
                        <div className="text-xs font-bold text-soot-700">{o.date} · {o.type}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`chip ${o.status === t('orders.cancelled') ? '!bg-ketchup-100 !text-ketchup-700' : '!bg-lettuce/20 !text-lettuce'}`}>{o.status}</span>
                      <div className="text-end">
                        <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('common.total')}</div>
                        <div className="font-display text-2xl text-soot-900">£{o.total.toFixed(2)}</div>
                      </div>
                      <Icon d={Icons.chevronDown} className={`h-5 w-5 text-soot-700 transition ${open ? 'rotate-180' : ''}`} strokeWidth={2.5} />
                    </div>
                  </button>
                  {open && (
                    <div className="border-t-2 border-soot-900 bg-sun-50 p-5">
                      <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('orders.items')}</div>
                      <ul className="space-y-2 text-sm">
                        {o.items.map((it) => (
                          <li key={it.name} className="flex justify-between font-medium">
                            <span>{it.name}{it.qty > 1 && <span className="text-soot-700"> × {it.qty}</span>}</span>
                            <span className="text-ketchup-600 font-black">£{(it.price * it.qty).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <Link to={`/orders/${o.id}/reorder`} className="btn-red !py-2">{t('orders.reorder')}</Link>
                        <Link to={`/orders/${o.id}/receipt`} className="btn-outline !py-2">{t('orders.viewReceipt')}</Link>
                        {o.status !== t('orders.cancelled') && <Link to={`/orders/${o.id}/help`} className="btn-outline !py-2">{t('orders.getHelp')}</Link>}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
