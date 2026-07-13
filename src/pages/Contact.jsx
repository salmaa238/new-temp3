import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { getRestaurant } from '../data/mockData.js';
import { useT } from '../i18n/LanguageContext.jsx';

export default function Contact() {
  const { t, lang } = useT();
  const restaurant = getRestaurant(lang) || {};
  const [form, setForm] = useState({ name: '', email: '', subject: t('contact.generalQ'), message: '' });
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault(); setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: '', email: '', subject: t('contact.generalQ'), message: '' });
  };

  return (
    <>
      <PageHeader eyebrow={t('contact.eyebrow')} title={t('contact.title')} subtitle={t('contact.subtitle')} />
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
          <div className="card overflow-hidden">
            <form onSubmit={submit} className="space-y-5 p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label">{t('contact.yourName')}</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></div>
                <div><label className="label">{t('contact.email')}</label><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" /></div>
              </div>
              <div>
                <label className="label">{t('contact.subject')}</label>
                <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input">
                  <option>{t('contact.generalQ')}</option><option>{t('contact.privateEvent')}</option><option>{t('contact.press')}</option><option>{t('contact.feedback')}</option><option>{t('contact.careers')}</option>
                </select>
              </div>
              <div><label className="label">{t('contact.message')}</label><textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input min-h-[160px] resize-none" placeholder={t('contact.messagePlaceholder')} /></div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className={`chip !bg-lettuce !text-white ${sent ? '' : 'opacity-0'}`}><Icon d={Icons.check} className="h-3 w-3" strokeWidth={3} />{t('contact.sent')}</span>
                <button type="submit" className="btn-red">{t('contact.send')} →</button>
              </div>
            </form>
          </div>

          <aside className="space-y-3">
            <Info emoji="📍" title={t('contact.visitUs')} lines={[restaurant.address]} />
            <Info emoji="📞" title={t('contact.call')} lines={[restaurant.phone]} />
            <Info emoji="📧" title={t('contact.emailCard')} lines={[restaurant.email]} />
            <div className="card p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">⏰</span>
                <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('contact.hours')}</div>
              </div>
              <ul className="space-y-2 text-sm font-medium">
                {(Array.isArray(restaurant.hours) ? restaurant.hours : []).map((h) => (
                  <li key={h.day} className="flex items-baseline justify-between gap-2">
                    <span className="text-soot-700">{h.day}</span>
                    <span className="font-display text-base">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Info({ emoji, title, lines }) {
  return (
    <div className="card p-6">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{emoji}</span>
        <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{title}</div>
      </div>
      <div className="mt-2 space-y-0.5 text-sm font-medium text-soot-900">{lines.map((l) => <div key={l}>{l}</div>)}</div>
    </div>
  );
}
