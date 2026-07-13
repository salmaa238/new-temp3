import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const times = ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

export default function BookTable() {
  const { t } = useT();
  const navigate = useNavigate();
  const [form, setForm] = useState({ date: '', time: '', party: 2, name: '', phone: '', notes: '', occasion: '' });
  const [submitted, setSubmitted] = useState(false);
  const submit = (e) => { e.preventDefault(); setSubmitted(true); setTimeout(() => navigate('/bookings'), 1800); };

  if (submitted) {
    return (
      <section className="bg-sun-300">
        <div className="mx-auto max-w-md px-4 py-24 md:px-8">
          <div className="card p-10 text-center">
            <div className="mx-auto grid h-20 w-20 place-content-center rounded-full border-2 border-soot-900 bg-lettuce text-white text-3xl shadow-chunky animate-bounce2">🤘</div>
            <h1 className="mt-6 font-display text-3xl uppercase">{t('book.requested')}</h1>
            <p className="mt-3 text-sm font-medium text-soot-700">{t('book.requestedSub')}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHeader eyebrow={t('book.eyebrow')} title={t('book.title')} subtitle={t('book.subtitle')} />
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <form onSubmit={submit} className="grid gap-6 md:grid-cols-[1fr_360px]">
          <div className="card space-y-6 p-7">
            <div>
              <label className="label">{t('book.partySize')}</label>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button key={n} type="button" onClick={() => setForm({ ...form, party: n })}
                    className={`h-12 w-12 rounded-full border-2 border-soot-900 font-display text-lg transition ${form.party === n ? 'bg-ketchup-600 text-white shadow-chunky-sm' : 'bg-white hover:bg-sun-100'}`}>
                    {n}
                  </button>
                ))}
                <button type="button" className="rounded-full border-2 border-soot-900 bg-white px-4 text-[10px] font-black uppercase tracking-wide text-soot-700 hover:bg-sun-100">{t('book.callUs')}</button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">{t('book.date')}</label><input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input" /></div>
              <div>
                <label className="label">{t('book.occasionOptional')}</label>
                <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} className="input">
                  <option value="">{t('book.noOccasion')}</option>
                  <option>{t('book.birthday')}</option><option>{t('book.anniversary')}</option><option>{t('book.dateNight')}</option><option>{t('book.business')}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label">{t('book.time')}</label>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {times.map((tm) => (
                  <button key={tm} type="button" onClick={() => setForm({ ...form, time: tm })}
                    className={`rounded-2xl border-2 border-soot-900 px-2 py-2.5 text-xs font-black uppercase transition ${form.time === tm ? 'bg-sun-400 shadow-chunky-sm' : 'bg-white hover:bg-sun-100'}`}>
                    {tm}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">{t('book.yourName')}</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></div>
              <div><label className="label">{t('book.phone')}</label><input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" placeholder="+44 7700 900 555" /></div>
            </div>

            <div><label className="label">{t('book.notes')}</label><textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="input min-h-[90px] resize-none" placeholder={t('book.notesPlaceholder')} /></div>
          </div>

          <aside className="space-y-4">
            <div className="card p-6">
              <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('book.summary')}</div>
              <div className="mt-4 space-y-3 text-sm">
                <Row icon={Icons.user} label={t('book.party')} value={`${form.party} ${form.party === 1 ? t('book.guest') : t('book.guests')}`} />
                <Row icon={Icons.calendar} label={t('book.date')} value={form.date || '—'} />
                <Row icon={Icons.clock} label={t('book.time')} value={form.time || '—'} />
                {form.occasion && <Row icon={Icons.star} label="" value={form.occasion} />}
              </div>
              <button type="submit" className="btn-red mt-6 w-full !py-4" disabled={!form.date || !form.time}>{t('book.confirm')} →</button>
            </div>
            <div className="card p-6 bg-sun-100">
              <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('book.goodToKnow')} 🤙</div>
              <ul className="mt-4 space-y-2 text-xs font-medium">
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-lettuce flex-shrink-0" strokeWidth={3} /> {t('book.hold15')}</li>
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-lettuce flex-shrink-0" strokeWidth={3} /> {t('book.cancel4h')}</li>
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-lettuce flex-shrink-0" strokeWidth={3} /> {t('book.large7')}</li>
              </ul>
            </div>
          </aside>
        </form>
      </section>
    </>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center gap-2 text-soot-700"><Icon d={icon} className="h-3.5 w-3.5" strokeWidth={2.5} />{label}</span>
      <span className="font-display text-lg uppercase">{value}</span>
    </div>
  );
}
