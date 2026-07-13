import { Link } from 'react-router-dom';
import { Icon, Icons, BoltLogo } from './Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { getRestaurant } from '../data/mockData.js';

export default function AuthShell({ title, subtitle, children, footer }) {
  const { t, lang } = useT();
  const restaurant = getRestaurant(lang);

  return (
    <section className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-sun-50">
      <div className="absolute inset-0 dot-pattern opacity-30" />
      <div className="relative mx-auto grid max-w-5xl gap-6 px-4 py-10 md:grid-cols-[1.1fr_1fr] md:px-8 md:py-16">
        <aside className="hidden flex-col justify-between rounded-bun border-2 border-soot-900 bg-ketchup-600 p-8 text-white shadow-chunky md:flex">
          <Link to="/" className="flex items-center gap-3">
            <BoltLogo className="h-12 w-12" />
            <div>
              <div className="font-display text-2xl uppercase text-white">{restaurant.name}</div>
              <div className="marker text-lg text-sun-300">{restaurant.tagline}</div>
            </div>
          </Link>

          <div className="my-8 space-y-3">
            <Bullet emoji="🍔" label="Smash patties, melty cheese." />
            <Bullet emoji="🤝" label="Free shake on your birthday." />
            <Bullet emoji="⚡" label="Reorder in two taps." />
          </div>

          <div className="space-y-2 border-t-2 border-white/30 pt-5 text-sm text-white/90">
            <div className="font-bold">{restaurant.address}</div>
            <div className="flex items-center gap-2 text-xs"><Icon d={Icons.phone} className="h-3.5 w-3.5" strokeWidth={2.5} /> {restaurant.phone}</div>
          </div>
        </aside>

        <div className="relative rounded-bun border-2 border-soot-900 bg-white shadow-chunky">
          <Link to="/" className="absolute end-4 top-4 z-10 grid h-10 w-10 place-content-center rounded-full border-2 border-soot-900 bg-sun-300 text-soot-900 hover:bg-sun-400" aria-label={t('common.close')}>
            <Icon d={Icons.close} className="h-4 w-4" strokeWidth={2.5} />
          </Link>

          <div className="border-b-2 border-soot-900 px-7 py-7 md:px-8">
            <div className="md:hidden mb-3 flex items-center gap-3">
              <BoltLogo className="h-10 w-10" />
              <div>
                <div className="font-display text-lg uppercase text-soot-900">{restaurant.name}</div>
                <div className="marker text-base text-ketchup-600">{restaurant.tagline}</div>
              </div>
            </div>
            <h1 className="font-display text-3xl uppercase leading-tight text-soot-900">{title}</h1>
            <p className="mt-2 text-sm text-soot-700">{subtitle}</p>
          </div>

          <div className="px-7 py-7 md:px-8">{children}</div>

          {footer && <div className="border-t-2 border-soot-900 bg-sun-100 px-7 py-4 text-center text-sm font-medium text-soot-900 md:px-8">{footer}</div>}
        </div>
      </div>
    </section>
  );
}

function Bullet({ emoji, label }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border-2 border-white/30 bg-white/10 p-3">
      <span className="text-2xl">{emoji}</span>
      <span className="text-sm font-bold">{label}</span>
    </div>
  );
}
