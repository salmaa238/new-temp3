import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons, BoltLogo } from '../components/Icons.jsx';
import { getOrders, getRestaurant } from '../data/mockData.js';
import { useT } from '../i18n/LanguageContext.jsx';

export default function ViewReceipt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang, isRtl } = useT();
  const restaurant = getRestaurant(lang) || {};
  const orders = useMemo(() => Array.isArray(getOrders(t, lang)) ? getOrders(t, lang) : [], [t, lang]);
  const order = (orders || []).find((o) => o.id === id) || (orders || [])[0] || { id: '', date: '', type: '', status: '', items: [] };

  const subtotal = (Array.isArray(order.items) ? order.items : []).reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0);
  const tax = +(subtotal * 0.20).toFixed(2);
  const delivery = order.type === t('cart.delivery') ? 2.99 : 0;
  const total = +(subtotal + tax + delivery).toFixed(2);

  return (
    <>
      <PageHeader eyebrow={t('receipt.eyebrow')} title={`${t('receipt.title')} ${order.id}`} subtitle={`${t('receipt.placedOn')} ${order.date} · ${order.type}`}>
        <button onClick={() => navigate(-1)} className="btn-outline !py-2"><Icon d={isRtl ? Icons.chevronRight : Icons.chevronLeft} className="h-3.5 w-3.5" strokeWidth={2.5} />{t('common.back')}</button>
      </PageHeader>

      <section className="mx-auto max-w-3xl px-4 py-12 md:px-8">
        <div className="card overflow-hidden print:bg-white print:text-soot-900 print:shadow-none">
          <div className="stripes-yellow border-b-2 border-soot-900 p-8 text-center">
            <BoltLogo className="mx-auto h-14 w-14" />
            <div className="mt-3 font-display text-2xl uppercase">{restaurant.name}</div>
            <div className="marker text-lg text-ketchup-600 mt-0.5">{restaurant.tagline}</div>
            <div className="mt-3 text-xs font-medium text-soot-900">{restaurant.address}</div>
            <div className="text-xs font-medium text-soot-900">{restaurant.phone} · {restaurant.email}</div>
          </div>

          <div className="bg-white p-8 md:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <Row label={t('receipt.orderId')} value={order.id} />
              <Row label={t('receipt.date')} value={order.date} />
              <Row label={t('receipt.type')} value={order.type} />
              <Row label={t('receipt.status')} value={<span className={`chip ${order.status === t('orders.cancelled') ? '!bg-ketchup-100 !text-ketchup-700' : '!bg-lettuce/20 !text-lettuce'}`}>{order.status}</span>} />
              <Row label={t('receipt.customer')} value="Sam Flint" />
              <Row label={t('receipt.phone')} value="+44 7700 900 555" />
            </div>

            <div className="my-7 h-1 w-12 bg-ketchup-600 rounded-full mx-auto" />

            <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('receipt.items')}</div>
            <ul className="space-y-3 text-sm">
              {(Array.isArray(order.items) ? order.items : []).map((it) => (
                <li key={it.name} className="flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-display text-base uppercase">{it.name}</div>
                    <div className="text-[10px] font-bold text-soot-700">£{it.price.toFixed(2)} × {it.qty}</div>
                  </div>
                  <div className="whitespace-nowrap font-display text-lg text-ketchup-600">£{(it.price * it.qty).toFixed(2)}</div>
                </li>
              ))}
            </ul>

            <div className="my-7 h-1 w-12 bg-ketchup-600 rounded-full mx-auto" />

            <div className="space-y-2 text-sm font-medium">
              <Line label={t('common.subtotal')} value={subtotal} />
              {delivery > 0 && <Line label={t('receipt.deliveryFee')} value={delivery} />}
              <Line label={t('common.tax')} value={tax} />
              <div className="mt-3 flex items-center justify-between rounded-2xl border-2 border-soot-900 bg-sun-300 px-4 py-3">
                <span className="font-display text-base uppercase">{t('common.total')}</span>
                <span className="font-display text-3xl">£{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="my-7 h-1 w-12 bg-ketchup-600 rounded-full mx-auto" />

            <div className="grid gap-4 sm:grid-cols-2 text-sm">
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('receipt.payment')}</div>
                <div className="mt-1 font-display text-base uppercase">Visa •••• 4242</div>
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{order.type === t('cart.delivery') ? t('receipt.deliveredTo') : t('receipt.pickedUp')}</div>
                <div className="mt-1 font-display text-base uppercase">{order.type === t('cart.delivery') ? '12 Hanbury Street' : restaurant.address}</div>
              </div>
            </div>

            <div className="mt-8 text-center text-xs font-medium text-soot-700">{t('receipt.thanksDining')} {new Date().toLocaleString(lang)}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 print:hidden">
          <button onClick={() => window.print()} className="btn-red">{t('receipt.print')}</button>
          <button className="btn-outline">{t('receipt.downloadPdf')}</button>
          <button className="btn-outline">{t('receipt.emailMe')}</button>
          <Link to={`/orders/${order.id}/reorder`} className="btn-ghost">{t('receipt.reorderThese')}</Link>
        </div>
      </section>
    </>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{label}</div>
      <div className="mt-1 font-display text-base uppercase">{value}</div>
    </div>
  );
}

function Line({ label, value }) {
  return (
    <div className="flex justify-between text-soot-700">
      <span>{label}</span>
      <span>£{value.toFixed(2)}</span>
    </div>
  );
}
