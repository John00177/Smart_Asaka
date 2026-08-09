import { useState } from 'react';
import { Eye, EyeOff, Phone, Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link, useRouter } from '@/router/Router';
import { Button, Card } from '@/components/ui';

export function SignInPage() {
  const { t, toast, setCurrentUser } = useApp();
  const { navigate } = useRouter();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!phone.trim()) errs.phone = 'Phone is required';
    if (!password) errs.password = 'Password is required';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setCurrentUser({ name: 'Aziz Toshmatov', role: 'customer' });
    toast('Welcome back!', 'success');
    navigate('/account');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center mx-auto mb-4 shadow-card">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 6L8 10v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10v-6L16 6z" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/>
              <circle cx="16" cy="15" r="3" fill="#0ac9a8"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold font-display mb-1">{t.auth.welcomeBack}</h1>
          <p className="text-muted text-sm">{t.auth.signInSubtitle}</p>
        </div>

        <Card className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-semibold mb-1.5 block">{t.auth.phone}</label>
              <div className="relative">
                <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full pl-11 pr-4 py-3 rounded-xl surface border ${errors.phone ? 'border-error-500' : 'border-base'} text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20`}
                  placeholder="+998 90 123 45 67"
                />
              </div>
              {errors.phone && <p className="text-error-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="text-sm font-semibold mb-1.5 block">{t.auth.password}</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-11 pr-11 py-3 rounded-xl surface border ${errors.password ? 'border-error-500' : 'border-base'} text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20`}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink-700 dark:hover:text-ink-200" aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-error-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <div className="flex justify-end">
              <Link to="/signin" className="text-sm text-brand-600 dark:text-brand-400 font-medium hover:underline">{t.auth.forgotPassword}</Link>
            </div>

            <Button type="submit" variant="primary" fullWidth size="lg">{t.auth.signIn}</Button>
          </form>

          <p className="text-center text-sm text-muted mt-5">
            {t.auth.noAccount} <Link to="/signup" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">{t.auth.signUp}</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
