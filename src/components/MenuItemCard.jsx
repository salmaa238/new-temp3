import { useState } from 'react';
import { Icon, Icons } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function MenuItemCard({ item, onOpen }) {
  const { t } = useT();
  return (
    <article onClick={() => onOpen(item)} className="group relative cursor-pointer overflow-hidden rounded-bun border-2 border-soot-900 bg-white shadow-chunky-sm transition hover:-translate-y-1 hover:shadow-chunky">
      <div className="relative aspect-square overflow-hidden bg-sun-100">
        <img src={item.image || ''} alt={item.name || ''} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" loading="lazy" />
        {(Array.isArray(item.tags) ? item.tags : []).length > 0 && (
          <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
            {(Array.isArray(item.tags) ? item.tags : []).slice(0, 2).map((tag) => (
              <span key={tag} className="sticker -rotate-2 bg-sun-300 shadow-chunky-sm">{tag}</span>
            ))}
          </div>
        )}
        <div className="absolute end-3 top-3 grid h-12 w-12 place-content-center rounded-full border-2 border-soot-900 bg-ketchup-600 text-white shadow-chunky-sm">
          <span className="font-display text-xs uppercase">£{(item.price || 0).toFixed(0)}</span>
        </div>
      </div>
      <div className="border-t-2 border-soot-900 p-4">
        <h3 className="font-display text-xl uppercase leading-tight text-soot-900">{item.name || ''}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-soot-700">{item.description || ''}</p>
        <button onClick={(e) => { e.stopPropagation(); onOpen(item); }} className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-soot-900 bg-soot-900 px-4 py-2.5 text-xs font-black uppercase tracking-wide text-sun-300 transition hover:bg-ketchup-600 hover:text-white">
          <Icon d={Icons.plus} className="h-3 w-3" strokeWidth={3} /> {t('common.addToCart')}
        </button>
      </div>
    </article>
  );
}

export function ItemModal({ item, onClose }) {
  const { addItem, setDrawerOpen } = useCart();
  const { t } = useT();
  const [variation, setVariation] = useState(item?.variations?.[0]?.name || null);
  const [mods, setMods] = useState([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  if (!item) return null;

  const varDelta = item.variations?.find((v) => v.name === variation)?.delta ?? 0;
  const modSum = item.modifiers?.filter((m) => mods.includes(m.name)).reduce((s, m) => s + m.price, 0) ?? 0;
  const unitPrice = item.price + varDelta + modSum;
  const toggleMod = (name) => setMods((prev) => prev.includes(name) ? prev.filter((m) => m !== name) : [...prev, name]);

  const add = () => {
    addItem({ key: `${item.id}|${variation || ''}|${mods.sort().join(',')}|${note}`, id: item.id, name: item.name, image: item.image, variation, modifiers: mods, note, unitPrice, qty });
    onClose();
    setDrawerOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <div className="absolute inset-0 bg-soot-900/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-t-bun border-2 border-soot-900 bg-sun-50 shadow-chunky-lg md:rounded-bun">
        <button onClick={onClose} className="absolute end-4 top-4 z-10 grid h-10 w-10 place-content-center rounded-full border-2 border-soot-900 bg-white text-soot-900 shadow-chunky-sm hover:bg-sun-300">
          <Icon d={Icons.close} className="h-4 w-4" strokeWidth={2.5} />
        </button>
        <div className="aspect-[16/10] w-full overflow-hidden bg-sun-100">
          <img src={item.image || ''} alt={item.name || ''} className="h-full w-full object-cover" />
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-6 md:p-8">
          {(Array.isArray(item.tags) ? item.tags : []).length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {(Array.isArray(item.tags) ? item.tags : []).map((tag) => <span key={tag} className="sticker -rotate-1">{tag}</span>)}
            </div>
          )}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl uppercase leading-tight text-soot-900">{item.name || ''}</h2>
              <p className="mt-2 text-sm text-soot-700">{item.description || ''}</p>
            </div>
            <div className="grid place-content-center rounded-2xl border-2 border-soot-900 bg-ketchup-600 px-4 py-2 text-white shadow-chunky-sm">
              <span className="font-display text-2xl">£{(item.price || 0).toFixed(2)}</span>
            </div>
          </div>

          {(Array.isArray(item.variations) ? item.variations : []).length > 0 && (
            <div className="mt-6">
              <div className="label">{t('item.chooseSize')}</div>
              <div className="flex flex-wrap gap-2">
                {(Array.isArray(item.variations) ? item.variations : []).map((v) => (
                  <button key={v.name} onClick={() => setVariation(v.name)}
                    className={`rounded-full border-2 px-4 py-2 text-xs font-black uppercase tracking-wide transition ${
                      variation === v.name ? 'border-soot-900 bg-sun-400 shadow-chunky-sm' : 'border-soot-900 bg-white hover:bg-sun-100'
                    }`}>
                    {v.name}{v.delta ? <span className="ms-1 text-ketchup-600">+£{v.delta.toFixed(2)}</span> : null}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(Array.isArray(item.modifiers) ? item.modifiers : []).length > 0 && (
            <div className="mt-6">
              <div className="label">{t('item.addOns')}</div>
              <div className="space-y-2">
                {(Array.isArray(item.modifiers) ? item.modifiers : []).map((m) => (
                  <label key={m.name} className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-soot-900 bg-white px-4 py-3 hover:bg-sun-100">
                    <span className="flex items-center gap-3">
                      <input type="checkbox" checked={mods.includes(m.name)} onChange={() => toggleMod(m.name)} className="h-4 w-4 accent-ketchup-600" />
                      <span className="text-sm font-bold">{m.name}</span>
                    </span>
                    <span className="text-sm font-black text-ketchup-600">{m.price ? `+£${m.price.toFixed(2)}` : t('common.free')}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <div className="label">{t('item.instructions')}</div>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('item.instructionsPlaceholder')} className="input min-h-[80px] resize-none" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t-2 border-soot-900 bg-white p-4 md:p-5">
          <div className="flex items-center rounded-full border-2 border-soot-900 bg-sun-100">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-content-center rounded-full hover:bg-sun-300"><Icon d={Icons.minus} className="h-4 w-4" strokeWidth={2.5} /></button>
            <span className="w-10 text-center font-display text-xl">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="grid h-10 w-10 place-content-center rounded-full hover:bg-sun-300"><Icon d={Icons.plus} className="h-4 w-4" strokeWidth={2.5} /></button>
          </div>
          <button onClick={add} className="btn-red flex-1 !py-3">
            {t('item.addFor')} £{((unitPrice || 0) * (qty || 1)).toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
