import { useEffect, useState } from 'react';
import { setupPWA, applyUpdate } from '../pwa.js';
import { Icon, Icons } from './Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const KEY = 'bb-pwa-dismissed';
const TTL = 1000 * 60 * 60 * 24 * 7;
const isIos = () => typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const isStandalone = () => typeof window !== 'undefined' && (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);

export default function PWAStatus() {
  const { t } = useT();
  const [installEvt, setInstallEvt] = useState(null);
  const [showInstall, setShowInstall] = useState(false);
  const [showIos, setShowIos] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const [offlineDismissed, setOfflineDismissed] = useState(false);

  useEffect(() => {
    setupPWA({ onNeedRefresh: () => setUpdateReady(true), onOfflineReady: () => setOfflineReady(true) });
  }, []);

  useEffect(() => {
    if (isStandalone()) return;
    const dismissedAt = Number(localStorage.getItem(KEY) || 0);
    if (Date.now() - dismissedAt < TTL) return;
    const onPrompt = (e) => { e.preventDefault(); setInstallEvt(e); setShowInstall(true); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    if (isIos() && !window.navigator.standalone) {
      const id = setTimeout(() => setShowIos(true), 4000);
      return () => { window.removeEventListener('beforeinstallprompt', onPrompt); clearTimeout(id); };
    }
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  useEffect(() => {
    const onInstalled = () => { setShowInstall(false); setShowIos(false); };
    window.addEventListener('appinstalled', onInstalled);
    return () => window.removeEventListener('appinstalled', onInstalled);
  }, []);

  const dismiss = () => { localStorage.setItem(KEY, String(Date.now())); setShowInstall(false); setShowIos(false); };
  const install = async () => {
    if (!installEvt) return;
    installEvt.prompt();
    const r = await installEvt.userChoice;
    if (r.outcome === 'dismissed') dismiss();
    setInstallEvt(null); setShowInstall(false);
  };

  return (
    <>
      {updateReady && (
        <div className="fixed inset-x-0 top-0 z-[200] flex justify-center px-4 pt-3">
          <div className="flex w-full max-w-xl items-center gap-3 rounded-2xl border-2 border-soot-900 bg-sun-300 px-4 py-3 shadow-chunky">
            <Icon d={Icons.bell} className="h-4 w-4 text-ketchup-600" strokeWidth={2.5} />
            <div className="min-w-0 flex-1">
              <div className="font-display text-base uppercase text-soot-900">{t('pwa.newVersion')}</div>
              <div className="text-xs font-bold text-soot-700">{t('pwa.refreshHint')}</div>
            </div>
            <button onClick={() => applyUpdate()} className="btn-red !py-2 !px-4 !text-[11px]">{t('pwa.reload')}</button>
            <button onClick={() => setUpdateReady(false)} className="text-soot-700 hover:text-ketchup-600" aria-label={t('common.close')}>
              <Icon d={Icons.close} className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      )}

      {offlineReady && !offlineDismissed && (
        <div className="fixed bottom-4 end-4 z-[150]">
          <div className="flex items-center gap-3 rounded-full border-2 border-soot-900 bg-lettuce px-4 py-2 text-xs font-black text-white">
            <Icon d={Icons.check} className="h-3.5 w-3.5" strokeWidth={3} /> {t('pwa.offlineReady')}
            <button onClick={() => setOfflineDismissed(true)} className="ms-1 hover:text-white" aria-label={t('common.close')}>
              <Icon d={Icons.close} className="h-3 w-3" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      )}

      {(showInstall || showIos) && (
        <div className="fixed inset-x-0 bottom-0 z-[150] flex justify-center px-3 pb-3 md:bottom-6 md:end-6 md:start-auto md:justify-end md:pb-0 md:pe-0">
          <div className="w-full max-w-sm rounded-bun border-2 border-soot-900 bg-white p-5 shadow-chunky">
            <div className="flex items-start gap-3">
              <img src="/icons/icon-192.png" alt="" className="h-12 w-12 flex-shrink-0 rounded-2xl border-2 border-soot-900" />
              <div className="min-w-0 flex-1">
                <div className="font-display text-lg uppercase text-soot-900">{t('pwa.installTitle')}</div>
                <div className="mt-0.5 text-xs text-soot-700">{showIos ? t('pwa.iosBody') : t('pwa.installBody')}</div>
              </div>
              <button onClick={dismiss} className="text-soot-700 hover:text-ketchup-600" aria-label={t('common.close')}>
                <Icon d={Icons.close} className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>
            {showInstall && installEvt && (
              <div className="mt-4 flex gap-2">
                <button onClick={dismiss} className="btn-outline flex-1 !py-2.5">{t('pwa.notNow')}</button>
                <button onClick={install} className="btn-yellow flex-1 !py-2.5">{t('pwa.install')}</button>
              </div>
            )}
            {showIos && (
              <ol className="mt-4 space-y-2 rounded-2xl border-2 border-soot-900 bg-sun-100 p-3 text-xs text-soot-900">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="flex items-start gap-2">
                    <span className="grid h-5 w-5 flex-shrink-0 place-content-center rounded-full border-2 border-soot-900 bg-ketchup-600 text-[10px] font-black text-white">{n}</span>
                    {n === 1 && (<>{t('pwa.iosStep1Pre')} <strong>{t('pwa.iosStep1Bold')}</strong> {t('pwa.iosStep1Post')}</>)}
                    {n === 2 && (<>{t('pwa.iosStep2Pre')} <strong>{t('pwa.iosStep2Bold')}</strong>.</>)}
                    {n === 3 && (<>{t('pwa.iosStep3Pre')} <strong>{t('pwa.iosStep3Bold')}</strong> {t('pwa.iosStep3Post')}</>)}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </>
  );
}
