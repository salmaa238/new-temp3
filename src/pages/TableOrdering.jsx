import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { tables, categories, getMenuItems } from '../data/mockData.js';
import MenuItemCard, { ItemModal } from '../components/MenuItemCard.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function TableOrdering() {
  const { t, lang } = useT();
  const menuItems = useMemo(() => Array.isArray(getMenuItems(t, lang)) ? getMenuItems(t, lang) : [], [t, lang]);
  const [params] = useSearchParams();
  const preset = params.get('table');
  const [selected, setSelected] = useState(preset || null);
  const [activeCat, setActiveCat] = useState('all');
  const [openItem, setOpenItem] = useState(null);
  const { subtotal, itemCount, setDrawerOpen } = useCart();
  const navigate = useNavigate();

  const visible = activeCat === 'all' ? (menuItems || []) : (menuItems || []).filter((m) => m.categoryId === activeCat);

  return (
    <>
      <PageHeader eyebrow={t('table.eyebrow')} title={t('table.title')} subtitle={t('table.subtitle')} />
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        {!selected ? (
          <div className="card p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-3xl uppercase text-soot-900">{t('table.chooseTable')}</h2>
              <div className="flex items-center gap-4 text-xs font-bold">
                <span className="flex items-center gap-2 text-lettuce"><span className="h-2.5 w-2.5 rounded-full bg-lettuce" />{t('table.available')}</span>
                <span className="flex items-center gap-2 text-soot-400"><span className="h-2.5 w-2.5 rounded-full bg-soot-400" />{t('table.occupied')}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7">
              {(Array.isArray(tables) ? tables : []).map((tb) => {
                const occupied = tb.status === 'occupied';
                return (
                  <button key={tb.id} disabled={occupied} onClick={() => setSelected(tb.id)}
                    className={`flex flex-col items-center rounded-2xl border-2 p-5 transition ${
                      occupied ? 'border-soot-200 bg-soot-50 text-soot-400 cursor-not-allowed' : 'border-soot-900 bg-white text-soot-900 hover:bg-sun-300 hover:-translate-y-0.5'
                    }`}>
                    <Icon d={Icons.table} className="h-6 w-6" strokeWidth={2.5} />
                    <div className="mt-2 font-display text-xl">{tb.id}</div>
                    <div className="text-[10px] font-black uppercase tracking-wide text-ketchup-600 mt-1">{tb.seats} {t('table.seats')}</div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-bun border-2 border-soot-900 bg-sun-300 p-5 shadow-chunky-sm">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-content-center rounded-full border-2 border-soot-900 bg-white"><Icon d={Icons.table} className="h-6 w-6 text-soot-900" strokeWidth={2.5} /></div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('table.orderingFor')}</div>
                  <div className="font-display text-3xl uppercase text-soot-900">{t('table.tableNum')} {selected}</div>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="btn-outline !py-2">{t('table.changeTable')}</button>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              <button onClick={() => setActiveCat('all')} className={`rounded-full border-2 border-soot-900 px-4 py-2 text-xs font-black uppercase ${activeCat === 'all' ? 'bg-sun-400' : 'bg-white hover:bg-sun-100'}`}>{t('home.allItems')}</button>
              {(Array.isArray(categories) ? categories : []).map((c) => (
                <button key={c.id} onClick={() => setActiveCat(c.id)} className={`flex items-center gap-1.5 rounded-full border-2 border-soot-900 px-4 py-2 text-xs font-black uppercase ${activeCat === c.id ? 'bg-sun-400' : 'bg-white hover:bg-sun-100'}`}>
                  <span>{c.emoji}</span>{t(c.tKey)}
                </button>
              ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(visible || []).map((m) => <MenuItemCard key={m.id} item={m} onOpen={setOpenItem} />)}
            </div>

            {itemCount > 0 && (
              <div className="sticky bottom-4 z-30 mt-10 flex items-center justify-between gap-4 rounded-bun border-2 border-soot-900 bg-soot-900 p-4 text-sun-50 shadow-chunky-lg">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-sun-300">{itemCount} {t('common.items')} · {t('table.tableNum')} {selected}</div>
                  <div className="font-display text-3xl text-sun-50">£{subtotal.toFixed(2)}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setDrawerOpen(true)} className="rounded-full border-2 border-sun-300 px-4 py-2 text-xs font-black uppercase text-sun-300 hover:bg-sun-300 hover:text-soot-900">{t('table.review')}</button>
                  <button onClick={() => navigate(`/order-success?table=${selected}`)} className="btn-yellow !py-3">{t('table.sendToKitchen')} →</button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
      {openItem && <ItemModal item={openItem} onClose={() => setOpenItem(null)} />}
    </>
  );
}
