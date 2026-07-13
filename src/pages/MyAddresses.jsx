import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { getAddresses } from '../data/mockData.js';
import { useT } from '../i18n/LanguageContext.jsx';

export default function MyAddresses() {
  const { t, lang } = useT();
  const [addresses, setAddresses] = useState(() => Array.isArray(getAddresses(lang)) ? getAddresses(lang) : []);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  useEffect(() => { setAddresses(Array.isArray(getAddresses(lang)) ? getAddresses(lang) : []); }, [lang]);

  const remove = (id) => setAddresses((a) => a.filter((x) => x.id !== id));
  const setDefault = (id) => setAddresses((a) => (Array.isArray(a) ? a.map((x) => ({ ...x, isDefault: x.id === id })) : []));
  const save = (data) => {
    if (editing) setAddresses((a) => (Array.isArray(a) ? a.map((x) => (x.id === editing.id ? { ...x, ...data } : x)) : []));
    else setAddresses((a) => [...(Array.isArray(a) ? a : []), { id: `a${Date.now()}`, isDefault: (Array.isArray(a) ? a.length : 0) === 0, ...data }]);
    setEditing(null); setShowForm(false);
  };

  return (
    <>
      <PageHeader eyebrow={t('addresses.eyebrow')} title={t('addresses.title')} subtitle={t('addresses.subtitle')} />
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl uppercase">{t('addresses.saved')}</h2>
          <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-red">
            <Icon d={Icons.plus} className="h-3.5 w-3.5" strokeWidth={3} />{t('addresses.newAddress')}
          </button>
        </div>

        {(Array.isArray(addresses) ? addresses : []).length === 0 ? (
          <div className="card p-12 text-center text-soot-700">{t('addresses.none')}</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {(Array.isArray(addresses) ? addresses : []).map((a) => (
              <div key={a.id} className={`card p-5 relative ${a.isDefault ? 'bg-sun-100' : ''}`}>
                {a.isDefault && <span className="absolute end-4 top-4 rounded-full border-2 border-soot-900 bg-ketchup-600 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-white -rotate-3">{t('addresses.default')}</span>}
                <div className="flex items-start gap-3">
                  <div className="grid h-12 w-12 place-content-center rounded-2xl border-2 border-soot-900 bg-sun-300 text-2xl">📍</div>
                  <div>
                    <div className="font-display text-xl uppercase text-soot-900">{a.label}</div>
                    <div className="mt-1 text-sm font-medium">{a.line1}</div>
                    <div className="text-sm text-soot-700">{a.city} · {a.zip}</div>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {!a.isDefault && <button onClick={() => setDefault(a.id)} className="btn-outline !py-1.5 !text-[10px]">{t('addresses.setDefault')}</button>}
                  <button onClick={() => { setEditing(a); setShowForm(true); }} className="btn-outline !py-1.5 !text-[10px]">{t('common.edit')}</button>
                  <button onClick={() => remove(a.id)} className="btn-ghost !py-1.5 !text-[10px] hover:!text-ketchup-600">{t('common.remove')}</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {showForm && <AddressForm initial={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSave={save} t={t} />}
    </>
  );
}

function AddressForm({ initial, onClose, onSave, t }) {
  const [form, setForm] = useState(initial || { label: '', line1: '', city: '', zip: '' });
  const submit = (e) => { e.preventDefault(); onSave(form); };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-soot-900/70 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={submit} className="relative w-full max-w-lg overflow-hidden rounded-bun border-2 border-soot-900 bg-sun-50 shadow-chunky-lg">
        <div className="border-b-2 border-soot-900 bg-white px-6 py-4 flex items-center justify-between">
          <div className="font-display text-2xl uppercase">{initial ? t('addresses.editAddress') : t('addresses.newAddress')}</div>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-content-center rounded-full border-2 border-soot-900 bg-sun-300 hover:bg-sun-400"><Icon d={Icons.close} className="h-4 w-4" strokeWidth={2.5} /></button>
        </div>
        <div className="space-y-4 p-6">
          <div><label className="label">{t('addresses.label')}</label><input required value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="input" placeholder={t('addresses.labelPlaceholder')} /></div>
          <div><label className="label">{t('addresses.street')}</label><input required value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} className="input" placeholder={t('addresses.streetPlaceholder')} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label">{t('addresses.city')}</label><input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input" /></div>
            <div><label className="label">{t('addresses.zip')}</label><input required value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="input" /></div>
          </div>
        </div>
        <div className="border-t-2 border-soot-900 bg-white px-6 py-4 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-outline">{t('common.cancel')}</button>
          <button type="submit" className="btn-red">{t('addresses.saveAddress')}</button>
        </div>
      </form>
    </div>
  );
}
