import PageHeader from '../components/PageHeader.jsx';
import { Link } from 'react-router-dom';
import { useT } from '../i18n/LanguageContext.jsx';

export default function PolicyPage({ title, subtitle, updated, sections, related = [] }) {
  const { t } = useT();
  return (
    <>
      <PageHeader eyebrow={t('policy.legal')} title={title} subtitle={subtitle}>
        <div className="text-[10px] font-black uppercase tracking-widest text-soot-900">{t('policy.lastUpdated')} {updated}</div>
      </PageHeader>
      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[220px_1fr]">
          <aside className="hidden md:block">
            <div className="sticky top-24">
              <div className="mb-4 text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('policy.onThisPage')}</div>
              <ul className="space-y-2 text-sm font-bold">
                {sections.map((s) => (
                  <li key={s.id}><a href={`#${s.id}`} className="text-soot-700 hover:text-ketchup-600">{s.heading}</a></li>
                ))}
              </ul>
            </div>
          </aside>
          <div className="card p-8 md:p-10">
            <div className="space-y-10">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <h2 className="font-display text-2xl uppercase">{s.heading}</h2>
                  <div className="mt-2 h-1 w-10 bg-ketchup-600 rounded-full" />
                  <div className="mt-4 space-y-3 text-sm leading-relaxed font-medium text-soot-900">
                    {s.body.map((p, i) => typeof p === 'string'
                      ? <p key={i}>{p}</p>
                      : <ul key={i} className="list-disc space-y-1.5 ps-5 marker:text-ketchup-600">{p.list.map((li) => <li key={li}>{li}</li>)}</ul>
                    )}
                  </div>
                </section>
              ))}
            </div>
            {related.length > 0 && (
              <div className="mt-12 border-t-2 border-soot-900 pt-6">
                <div className="mb-3 text-[10px] font-black uppercase tracking-widest text-ketchup-600">{t('policy.related')}</div>
                <div className="flex flex-wrap gap-2">
                  {related.map((r) => <Link key={r.to} to={r.to} className="rounded-full border-2 border-soot-900 bg-white px-4 py-1.5 text-xs font-black uppercase text-soot-900 hover:bg-sun-200">{r.label}</Link>)}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
