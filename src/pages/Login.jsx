import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { Icon, Icons, GoogleMark, AppleMark } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function Login() {
  const { t } = useT();
  const navigate = useNavigate();
  const [method, setMethod] = useState('email');
  const [stage, setStage] = useState('form');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState(['', '', '', '']);
  const [resend, setResend] = useState(0);

  useEffect(() => {
    if (stage !== 'code') return;
    setResend(30);
    const id = setInterval(() => setResend((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [stage]);

  return (
    <AuthShell
      title={t('login.title')}
      subtitle={t('login.sub')}
      footer={<>{t('login.noAccount')} <Link to="/register" className="font-black text-ketchup-600 hover:underline">{t('login.createOne')}</Link></>}
    >
      <div className="mb-5 inline-flex w-full rounded-full border-2 border-soot-900 bg-sun-100 p-1">
        <Tab active={method === 'email'} onClick={() => { setMethod('email'); setStage('form'); }}><Icon d={Icons.mail} className="h-3.5 w-3.5" strokeWidth={2.5} /> {t('login.tabEmail')}</Tab>
        <Tab active={method === 'phone'} onClick={() => { setMethod('phone'); setStage('form'); }}><Icon d={Icons.phone} className="h-3.5 w-3.5" strokeWidth={2.5} /> {t('login.tabPhone')}</Tab>
      </div>

      {method === 'email' && (
        <form onSubmit={(e) => { e.preventDefault(); navigate('/'); }} className="space-y-4">
          <Field label={t('login.emailLabel')} icon={Icons.mail} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('login.emailPlaceholder')} autoComplete="email" />
          <Field label={t('login.passwordLabel')} icon={Icons.lock} type={showPw ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('login.passwordPlaceholder')} autoComplete="current-password"
            suffix={<button type="button" onClick={() => setShowPw(v => !v)} className="text-soot-700 hover:text-ketchup-600"><Icon d={showPw ? Icons.eyeOff : Icons.eye} className="h-4 w-4" strokeWidth={2.5} /></button>} />
          <div className="flex items-center justify-between text-sm">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 accent-ketchup-600" />
              <span className="font-bold">{t('login.rememberMe')}</span>
            </label>
            <button type="button" className="text-xs font-black text-ketchup-600 hover:underline">{t('login.forgotPassword')}</button>
          </div>
          <button type="submit" className="btn-red w-full !py-4 !text-base">{t('login.signIn')} →</button>
        </form>
      )}

      {method === 'phone' && stage === 'form' && (
        <form onSubmit={(e) => { e.preventDefault(); setStage('code'); }} className="space-y-4">
          <div>
            <label className="label">{t('login.phoneLabel')}</label>
            <div className="flex gap-2">
              <select className="input !w-28 !px-2"><option>+44</option><option>+1</option><option>+966</option><option>+971</option></select>
              <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input flex-1" placeholder="7700 900 555" />
            </div>
          </div>
          <button type="submit" className="btn-red w-full !py-4 !text-base">{t('login.sendCode')}</button>
          <p className="text-center text-xs text-soot-700">{t('login.agree')} <Link to="/terms" className="text-ketchup-600 underline">{t('footer.terms')}</Link> {t('login.and')} <Link to="/privacy" className="text-ketchup-600 underline">{t('footer.privacy')}</Link>.</p>
        </form>
      )}

      {method === 'phone' && stage === 'code' && (
        <form onSubmit={(e) => { e.preventDefault(); navigate('/'); }} className="space-y-4">
          <div className="text-sm font-medium">{t('login.sentTo')} <span className="text-ketchup-600 font-black">{phone}</span></div>
          <div className="flex justify-center gap-2" dir="ltr">
            {code.map((c, i) => (
              <input key={i} value={c} onChange={(e) => { const v = e.target.value.slice(-1); const next = [...code]; next[i] = v; setCode(next); }} maxLength={1} inputMode="numeric"
                className="h-14 w-12 rounded-2xl border-2 border-soot-900 bg-white text-center font-display text-2xl text-soot-900 focus:outline-none focus:ring-4 focus:ring-sun-200" />
            ))}
          </div>
          <button type="submit" className="btn-red w-full !py-4 !text-base">{t('login.verify')}</button>
          <div className="flex items-center justify-between text-xs">
            <button type="button" onClick={() => setStage('form')} className="text-soot-700 hover:text-ketchup-600 font-bold">{t('login.useDifferent')}</button>
            <button type="button" disabled={resend > 0} onClick={() => setResend(30)} className="font-black text-ketchup-600 hover:underline disabled:text-soot-400">{resend > 0 ? `${t('login.resendIn')} ${resend}s` : t('login.resend')}</button>
          </div>
        </form>
      )}

      {stage !== 'code' && (
        <>
          <div className="my-5 flex items-center gap-3 text-xs font-black uppercase tracking-wide text-soot-700">
            <span className="h-px flex-1 bg-soot-900" />{t('login.orContinueWith')}<span className="h-px flex-1 bg-soot-900" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <SocialButton onClick={() => navigate('/')}><GoogleMark /> {t('login.google')}</SocialButton>
            <SocialButton onClick={() => navigate('/')}><AppleMark /> {t('login.apple')}</SocialButton>
          </div>
        </>
      )}
    </AuthShell>
  );
}

function Tab({ active, onClick, children }) {
  return (
    <button type="button" onClick={onClick} className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-black uppercase tracking-wide transition ${active ? 'bg-soot-900 text-sun-300' : 'text-soot-900 hover:bg-sun-200'}`}>
      {children}
    </button>
  );
}

function Field({ label, icon, suffix, ...rest }) {
  return (
    <div>
      <label className="label">{label}</label>
      <div className="relative">
        {icon && <Icon d={icon} className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-soot-700" strokeWidth={2.5} />}
        <input {...rest} className={`input ${icon ? 'ps-10' : ''} ${suffix ? 'pe-10' : ''}`} />
        {suffix && <div className="absolute end-3 top-1/2 -translate-y-1/2">{suffix}</div>}
      </div>
    </div>
  );
}

function SocialButton({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} className="flex items-center justify-center gap-2 rounded-2xl border-2 border-soot-900 bg-white px-4 py-3 text-xs font-black uppercase tracking-wide text-soot-900 hover:bg-sun-100">
      {children}
    </button>
  );
}
