import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { Icon, Icons } from './Icons.jsx';

export default function CartDrawer() {
  const { drawerOpen, setDrawerOpen, items, subtotal, updateQty, removeItem, clear, orderType, setOrderType } = useCart();
  const { t, isRtl } = useT();
  const navigate = useNavigate();

  const orderTypes = [
    { id: 'dinein', label: t('cart.dinein'), icon: Icons.table },
    { id: 'pickup', label: t('cart.pickup'), icon: Icons.store },
    { id: 'delivery', label: t('cart.delivery'), icon: Icons.truck },
  ];

  if (!drawerOpen) return null;
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? 2.99 : 0;
  const tax = subtotal * 0.20;
  const total = subtotal + deliveryFee + tax;

  const checkout = () => { setDrawerOpen(false); navigate('/order-success'); clear(); };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-soot-900/70 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
      <aside className={`absolute top-0 flex h-full w-full max-w-md flex-col bg-sun-50 shadow-2xl border-soot-900 ${isRtl ? 'start-0 border-e-2' : 'end-0 border-s-2'}`}>
        <div className="stripes-yellow border-b-2 border-soot-900 px-6 py-4 flex items-center justify-between">
          <div>
            <div className="font-display text-2xl uppercase text-soot-900">{t('cart.title')}</div>
            <div className="text-xs font-bold text-soot-700">{items.length} {items.length === 1 ? t('common.item') : t('common.items')}</div>
          </div>
          <button onClick={() => setDrawerOpen(false)} className="grid h-10 w-10 place-content-center rounded-full border-2 border-soot-900 bg-white text-soot-900 hover:bg-sun-300" aria-label={t('common.close')}>
            <Icon d={Icons.close} strokeWidth={2.5} className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b-2 border-soot-900 bg-white px-6 py-4">
          <div className="label">{t('cart.orderType')}</div>
          <div className="grid grid-cols-3 gap-2">
            {orderTypes.map((ty) => (
              <button
                key={ty.id}
                onClick={() => setOrderType(ty.id)}
                className={`flex flex-col items-center gap-1 rounded-2xl border-2 px-2 py-3 text-[10px] font-black uppercase tracking-wide transition ${
                  orderType === ty.id ? 'border-soot-900 bg-sun-400 shadow-chunky-sm' : 'border-soot-900 bg-white hover:bg-sun-100'
                }`}
              >
                <Icon d={ty.icon} className="h-4 w-4" strokeWidth={2.5} />
                {ty.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="grid h-20 w-20 place-content-center rounded-full border-2 border-soot-900 bg-sun-300 text-5xl animate-wobble">🛍️</div>
              <div className="mt-5 font-display text-2xl uppercase text-soot-900">{t('cart.empty')}</div>
              <p className="mt-1 max-w-xs text-sm text-soot-700">{t('cart.emptySub')}</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((it) => (
                <li key={it.key} className="flex gap-3 rounded-2xl border-2 border-soot-900 bg-white p-3">
                  <img src={it.image} alt={it.name} className="h-20 w-20 flex-shrink-0 rounded-2xl border-2 border-soot-900 object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="truncate font-display text-sm uppercase text-soot-900">{it.name}</div>
                        {it.variation && <div className="text-[10px] font-bold uppercase tracking-wide text-ketchup-600">{it.variation}</div>}
                        {it.modifiers?.length > 0 && <div className="text-xs text-soot-700">+ {it.modifiers.join(', ')}</div>}
                        {it.note && <div className="mt-1 text-xs italic text-soot-700">"{it.note}"</div>}
                      </div>
                      <button onClick={() => removeItem(it.key)} className="text-soot-700 hover:text-ketchup-600" aria-label={t('common.remove')}>
                        <Icon d={Icons.trash} className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full border-2 border-soot-900 bg-sun-100">
                        <button onClick={() => updateQty(it.key, -1)} className="grid h-7 w-7 place-content-center hover:bg-sun-300 rounded-full"><Icon d={Icons.minus} className="h-3 w-3" strokeWidth={2.5} /></button>
                        <span className="w-7 text-center text-sm font-black">{it.qty}</span>
                        <button onClick={() => updateQty(it.key, 1)} className="grid h-7 w-7 place-content-center hover:bg-sun-300 rounded-full"><Icon d={Icons.plus} className="h-3 w-3" strokeWidth={2.5} /></button>
                      </div>
                      <div className="font-display text-lg text-ketchup-600">£{(it.unitPrice * it.qty).toFixed(2)}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t-2 border-soot-900 bg-white px-6 py-5">
            <div className="space-y-2 text-sm">
              <Row label={t('common.subtotal')} value={subtotal} />
              {deliveryFee > 0 && <Row label={t('common.delivery')} value={deliveryFee} />}
              <Row label={t('common.tax')} value={tax} />
              <div className="mt-3 flex items-center justify-between rounded-2xl border-2 border-soot-900 bg-sun-300 px-4 py-3">
                <span className="font-display text-base uppercase">{t('common.total')}</span>
                <span className="font-display text-3xl text-soot-900">£{total.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={checkout} className="btn-red mt-4 w-full !py-4 !text-base">{t('cart.checkout')} →</button>
          </div>
        )}
      </aside>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-soot-700 font-medium">
      <span>{label}</span>
      <span>£{value.toFixed(2)}</span>
    </div>
  );
}
