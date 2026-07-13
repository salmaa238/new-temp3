import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function Profile() {
  const { t } = useT();
  const [form, setForm] = useState({ firstName: 'Sam', lastName: 'Flint', email: 'sam@example.com', phone: '+44 7700 900 555', birthday: '1990-06-15' });
  const [prefs, setPrefs] = useState({ promo: true, sms: true, receipts: true });
  const [saved, setSaved] = useState(false);
  const save = (e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <>
      <PageHeader eyebrow={t('profile.eyebrow')} title={t('profile.title')} subtitle={t('profile.subtitle')} />
      <section className="mx-auto max-w-4xl px-4 py-12 md:px-8">
        <div className="grid gap-6 md:grid-cols-[260px_1fr]">
          <div className="card p-7 text-center md:sticky md:top-24 md:self-start">
            <div className="mx-auto grid h-24 w-24 place-content-center rounded-full border-2 border-soot-900 bg-ketchup-600 font-display text-3xl uppercase text-white shadow-chunky-sm">{form.firstName[0]}{form.lastName[0]}</div>
            <div className="mt-5 font-display text-xl uppercase">{form.firstName} {form.lastName}</div>
            <div className="text-xs font-medium text-soot-700">{form.email}</div>
            <button className="btn-outline mt-5 w-full !py-2 !text-[10px]">{t('profile.changePhoto')}</button>
          </div>

          <form onSubmit={save} className="space-y-6">
            <div className="card p-7">
              <div className="mb-5 font-display text-2xl uppercase">{t('profile.personalDetails')}</div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label">{t('profile.firstName')}</label><input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="input" /></div>
                <div><label className="label">{t('profile.lastName')}</label><input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="input" /></div>
                <div><label className="label">{t('profile.email')}</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" /></div>
                <div><label className="label">{t('profile.phone')}</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" /></div>
                <div className="sm:col-span-2"><label className="label">{t('profile.birthday')}</label><input type="date" value={form.birthday} onChange={(e) => setForm({ ...form, birthday: e.target.value })} className="input" /></div>
              </div>
            </div>

            <div className="card p-7">
              <div className="mb-5 font-display text-2xl uppercase">{t('profile.notifications')}</div>
              <div className="space-y-2">
                {[{ id: 'receipts', label: t('profile.receipts') }, { id: 'sms', label: t('profile.sms') }, { id: 'promo', label: t('profile.promo') }].map((p) => (
                  <label key={p.id} className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-soot-900 bg-white px-4 py-3 hover:bg-sun-100">
                    <span className="text-sm font-bold">{p.label}</span>
                    <button type="button" role="switch" aria-checked={prefs[p.id]} onClick={() => setPrefs({ ...prefs, [p.id]: !prefs[p.id] })} className={`relative h-7 w-12 rounded-full border-2 border-soot-900 transition ${prefs[p.id] ? 'bg-ketchup-600' : 'bg-sun-100'}`}>
                      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${prefs[p.id] ? 'start-5' : 'start-0.5'}`} />
                    </button>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className={`chip !bg-lettuce !border-soot-900 !text-white ${saved ? '' : 'opacity-0'}`}><Icon d={Icons.check} className="h-3 w-3" strokeWidth={3} />{t('profile.saved')}</span>
              <div className="flex gap-2">
                <button type="reset" className="btn-outline">{t('common.reset')}</button>
                <button type="submit" className="btn-red">{t('common.saveChanges')}</button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
