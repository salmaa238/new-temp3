import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { getBookings } from '../data/mockData.js';
import { useT } from '../i18n/LanguageContext.jsx';

export default function MyBookings() {
  const { t, lang } = useT();
  const bookings = useMemo(() => Array.isArray(getBookings(t, lang)) ? getBookings(t, lang) : [], [t, lang]);
  const [tab, setTab] = useState('upcoming');
  const today = '2026-05-16';

  const upcoming = (bookings || []).filter((b) => b.date >= today && b.status !== t('bookings.cancelled'));
  const past = (bookings || []).filter((b) => b.date < today || b.status === t('bookings.cancelled'));
  const list = tab === 'upcoming' ? upcoming : past;

  return (
    <>
      <PageHeader eyebrow={t('bookings.eyebrow')} title={t('bookings.title')} subtitle={t('bookings.subtitle')}>
        <Link to="/book-table" className="btn-red"><Icon d={Icons.plus} className="h-3.5 w-3.5" strokeWidth={3} />{t('bookings.newReservation')}</Link>
      </PageHeader>
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <div className="mb-6 inline-flex rounded-full border-2 border-soot-900 bg-white p-1">
          {[
            { id: 'upcoming', label: `${t('bookings.upcoming')} (${upcoming.length})` },
            { id: 'past', label: `${t('bookings.past')} (${past.length})` },
          ].map((tb) => (
            <button key={tb.id} onClick={() => setTab(tb.id)} className={`rounded-full px-4 py-2 text-xs font-black uppercase tracking-wide ${tab === tb.id ? 'bg-soot-900 text-sun-300' : 'text-soot-900 hover:bg-sun-200'}`}>
              {tb.label}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="mx-auto grid h-16 w-16 place-content-center rounded-full border-2 border-soot-900 bg-sun-300 text-4xl">📅</div>
            <div className="mt-4 font-display text-2xl uppercase">{t('bookings.nothingHere')}</div>
            <p className="mt-2 text-sm font-medium text-soot-700">{tab === 'upcoming' ? t('bookings.noUpcoming') : t('bookings.noPast')}</p>
            <Link to="/book-table" className="btn-red mt-5 inline-flex">{t('bookings.newReservation')}</Link>
          </div>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {list.map((b, i) => (
              <li key={b.id} className={`card p-6 ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'} hover:rotate-0 transition-transform`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-16 w-16 flex-col items-center justify-center rounded-2xl border-2 border-soot-900 bg-ketchup-600 text-white text-center">
                      <div className="text-[9px] font-black uppercase tracking-widest leading-none">{new Date(b.date).toLocaleString(lang, { month: 'short' })}</div>
                      <div className="mt-1 font-display text-2xl leading-none">{new Date(b.date).getDate()}</div>
                    </div>
                    <div>
                      <div className="font-display text-lg uppercase">{b.id}</div>
                      <div className="text-xs font-bold text-soot-700">{b.time} · {b.party} {t('book.guests')}</div>
                    </div>
                  </div>
                  <span className={`chip ${b.status === t('bookings.cancelled') ? '!bg-ketchup-100 !text-ketchup-700' : '!bg-lettuce/20 !text-lettuce'}`}>{b.status}</span>
                </div>
                {b.notes && <div className="mt-4 rounded-2xl bg-sun-100 p-3 text-sm italic font-medium border-2 border-soot-900">"{b.notes}"</div>}
                <div className="mt-5 flex flex-wrap gap-2">
                  {b.status === t('bookings.confirmed') && (
                    <>
                      <button className="btn-outline !py-1.5 !text-[10px]">{t('bookings.modify')}</button>
                      <button className="btn-ghost !py-1.5 !text-[10px] hover:!text-ketchup-600">{t('common.cancel')}</button>
                    </>
                  )}
                  {b.status === t('bookings.completed') && <Link to="/book-table" className="btn-outline !py-1.5 !text-[10px]">{t('bookings.bookAgain')}</Link>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
