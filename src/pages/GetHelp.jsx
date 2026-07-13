import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { getOrders, getRestaurant } from '../data/mockData.js';
import { useT } from '../i18n/LanguageContext.jsx';

export default function GetHelp() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang, isRtl } = useT();
  const restaurant = getRestaurant(lang) || {};
  const orders = useMemo(() => Array.isArray(getOrders(t, lang)) ? getOrders(t, lang) : [], [t, lang]);
  const order = (orders || []).find((o) => o.id === id) || (orders || [])[0] || { id: '', date: '', type: '', total: 0, items: [] };

  const issueTypes = [
    { id: 'missing', emoji: '🤔', title: t('help.missing'), body: t('help.missingBody') },
    { id: 'wrong', emoji: '🙅', title: t('help.wrong'), body: t('help.wrongBody') },
    { id: 'quality', emoji: '👎', title: t('help.quality'), body: t('help.qualityBody') },
    { id: 'late', emoji: '🐢', title: t('help.late'), body: t('help.lateBody') },
    { id: 'billing', emoji: '💸', title: t('help.billing'), body: t('help.billingBody') },
    { id: 'other', emoji: '✨', title: t('help.other'), body: t('help.otherBody') },
  ];

  const [issue, setIssue] = useState(null);
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');
  const [photos, setPhotos] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleItem = (n) => setItems((s) => s.includes(n) ? s.filter((x) => x !== n) : [...s, n]);
  const onPhotos = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    setPhotos(files.map((f) => ({ name: f.name, url: URL.createObjectURL(f) })));
  };
  const submit = (e) => { e.preventDefault(); setSubmitted(true); };

  if (submitted) {
    return (
      <section className="bg-sun-300">
        <div className="mx-auto max-w-xl px-4 py-24 md:px-8">
          <div className="card p-10 text-center">
            <div className="mx-auto grid h-20 w-20 place-content-center rounded-full border-2 border-soot-900 bg-lettuce text-white text-3xl shadow-chunky animate-bounce2">🤘</div>
            <h1 className="mt-6 font-display text-3xl uppercase">{t('help.gotIt')}</h1>
            <p className="mt-4 text-sm font-medium text-soot-900">
              {t('help.ticketIn')} <span className="px-2 py-0.5 bg-soot-900 text-sun-300 rounded font-black">#BB-SP-{Math.floor(1000 + Math.random() * 9000)}</span> {t('help.forOrder')} <span className="font-black text-ketchup-600">{order.id}</span> {t('help.isQueued')} <span className="font-black text-ketchup-600">{t('help.hour')}</span>.
            </p>
            <div className="mt-7 flex flex-col gap-2 sm:flex-row">
              <Link to="/orders" className="btn-outline flex-1 !py-3">{t('help.backOrders')}</Link>
              <Link to="/" className="btn-red flex-1 !py-3">{t('help.orderElse')}</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const needsItems = issue === 'missing' || issue === 'wrong' || issue === 'quality';

  return (
    <>
      <PageHeader eyebrow={`${t('help.orderPrefix')} ${order.id}`} title={t('help.title')} subtitle={t('help.subtitle')}>
        <button onClick={() => navigate(-1)} className="btn-outline !py-2"><Icon d={isRtl ? Icons.chevronRight : Icons.chevronLeft} className="h-3.5 w-3.5" strokeWidth={2.5} />{t('common.back')}</button>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <form onSubmit={submit} className="space-y-6">
            <div className="card p-7">
              <div className="mb-5 font-display text-2xl uppercase">{t('help.step1')}</div>
              <div className="grid gap-3 sm:grid-cols-2">
                {issueTypes.map((ty) => (
                  <button key={ty.id} type="button" onClick={() => setIssue(ty.id)} className={`flex items-start gap-3 rounded-2xl border-2 border-soot-900 p-4 text-start transition ${issue === ty.id ? 'bg-sun-400 shadow-chunky-sm' : 'bg-white hover:bg-sun-100'}`}>
                    <span className="text-3xl flex-shrink-0">{ty.emoji}</span>
                    <div>
                      <div className="font-display text-base uppercase">{ty.title}</div>
                      <div className="text-xs font-medium text-soot-700 mt-0.5">{ty.body}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {issue && (
              <>
                {needsItems && (
                  <div className="card p-7">
                    <div className="mb-3 font-display text-2xl uppercase">{t('help.step2items')}</div>
                    <div className="space-y-2">
                      {(Array.isArray(order.items) ? order.items : []).map((it) => (
                        <label key={it.name} className="flex cursor-pointer items-center justify-between rounded-2xl border-2 border-soot-900 bg-white px-4 py-3 hover:bg-sun-100">
                          <span className="flex items-center gap-3">
                            <input type="checkbox" checked={items.includes(it.name)} onChange={() => toggleItem(it.name)} className="h-4 w-4 accent-ketchup-600" />
                            <span><span className="font-display text-base uppercase">{it.name || ''}</span><span className="ms-2 text-xs font-bold text-soot-700">× {it.qty || 1}</span></span>
                          </span>
                          <span className="text-sm font-black text-ketchup-600">£{((it.price || 0) * (it.qty || 1)).toFixed(2)}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className="card p-7">
                  <div className="mb-3 font-display text-2xl uppercase">{needsItems ? t('help.step3msg') : t('help.step2msg')}</div>
                  <textarea required value={message} onChange={(e) => setMessage(e.target.value)} className="input min-h-[140px] resize-none" placeholder={t('help.messagePlaceholder')} />
                  <div className="mt-5">
                    <div className="label">{t('help.addPhotos')}</div>
                    <label className="flex cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-soot-900 px-4 py-6 text-center text-sm hover:bg-sun-100">
                      <input type="file" accept="image/*" multiple onChange={onPhotos} className="hidden" />
                      <div>
                        <div className="font-display text-base uppercase">{t('help.uploadCta')} 📷</div>
                        <div className="text-[10px] font-bold uppercase text-soot-700 mt-1">{t('help.uploadHint')}</div>
                      </div>
                    </label>
                    {photos.length > 0 && (
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {photos.map((p) => <div key={p.name} className="aspect-square overflow-hidden rounded-2xl border-2 border-soot-900"><img src={p.url} alt="" className="h-full w-full object-cover" /></div>)}
                      </div>
                    )}
                  </div>
                  <div className="mt-5">
                    <div className="label">{t('help.makeRight')}</div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {[t('help.refund'), t('help.replacement'), t('help.storeCredit')].map((r) => (
                        <label key={r} className="flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-soot-900 bg-white px-4 py-3 text-sm font-bold hover:bg-sun-100">
                          <input type="radio" name="resolution" value={r} className="accent-ketchup-600" />{r}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-[10px] font-black uppercase tracking-widest text-soot-700">{t('help.submitNote')}</div>
                  <button type="submit" className="btn-red">{t('help.submitBtn')} →</button>
                </div>
              </>
            )}
          </form>

          <aside className="space-y-4">
            <div className="card p-5">
              <div className="text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('help.recap')}</div>
              <div className="mt-3 font-display text-lg uppercase">{order.id}</div>
              <div className="text-xs font-bold text-soot-700">{order.date} · {order.type} · £{(order.total || 0).toFixed(2)}</div>
              <ul className="mt-3 space-y-1.5 border-t-2 border-soot-900 pt-3 text-sm font-medium">
                {(Array.isArray(order.items) ? order.items : []).map((it) => (
                  <li key={it.name} className="flex justify-between">
                    <span>{it.name}{(it.qty || 1) > 1 && <span className="text-soot-700"> × {it.qty}</span>}</span>
                    <span className="text-ketchup-600 font-black">£{((it.price || 0) * (it.qty || 1)).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <Link to={`/orders/${order.id}/receipt`} className="mt-4 inline-flex items-center gap-1 text-xs font-black uppercase tracking-wide text-ketchup-600 hover:underline">
                {t('help.viewReceipt')}<Icon d={isRtl ? Icons.chevronLeft : Icons.chevronRight} className="h-3 w-3" strokeWidth={3} />
              </Link>
            </div>

            <div className="card p-5">
              <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('help.talkToUs')}</div>
              <div className="space-y-2">
                <ContactRow emoji="📞" title={t('contact.call')} body={restaurant.phone || ''} cta={t('help.callNow')} href={restaurant.phone ? `tel:${restaurant.phone.replace(/[^\d+]/g, '')}` : undefined} />
                <ContactRow emoji="📧" title={t('contact.emailCard')} body={restaurant.email || ''} cta={t('help.compose')} href={restaurant.email ? `mailto:${restaurant.email}?subject=Order ${order.id}` : undefined} />
                <ContactRow emoji="💬" title={t('help.liveChat')} body={t('help.chatHours')} cta={t('help.startChat')} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function ContactRow({ emoji, title, body, cta, href }) {
  const Wrap = href ? 'a' : 'button';
  return (
    <Wrap href={href} type={href ? undefined : 'button'} className="flex w-full items-center gap-3 rounded-2xl border-2 border-soot-900 bg-white p-3 text-start hover:bg-sun-100">
      <span className="text-2xl flex-shrink-0">{emoji}</span>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-bold">{title}</div>
        <div className="truncate text-[10px] font-bold text-soot-700">{body}</div>
      </div>
      <span className="text-[10px] font-black uppercase tracking-wide text-ketchup-600">{cta}</span>
    </Wrap>
  );
}
