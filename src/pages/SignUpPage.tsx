import { useState } from 'react';
import { Eye, EyeOff, Phone, Lock, Shield, Store, User as UserIcon, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link, useRouter } from '@/router/Router';
import { Button, Card } from '@/components/ui';

type Role = 'customer' | 'business' | 'admin';

export function SignUpPage() {
  const { t, toast, setCurrentUser } = useApp();
  const { navigate } = useRouter();
  const [role, setRole] = useState<Role>('customer');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const roles: { id: Role; label: string; desc: string; icon: React.ReactNode }[] = [
    { id: 'customer', label: t.auth.roleCustomer, desc: t.auth.roleCustomerDesc, icon: <UserIcon size={20} /> },
    { id: 'business', label: t.auth.roleBusiness, desc: t.auth.roleBusinessDesc, icon: <Store size={20} /> },
    { id: 'admin', label: t.auth.roleAdmin, desc: t.auth.roleAdminDesc, icon: <Shield size={20} /> },
  ];

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required';
    if (!phone.trim()) errs.phone = 'Phone is required';
    if (password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (password !== confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!agreed) errs.terms = 'You must agree to the terms';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setCurrentUser({ name: fullName, role });
    toast('Account created successfully!', 'success');
    navigate(role === 'business' ? '/dashboard/business' : role === 'admin' ? '/dashboard/admin' : '/account');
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
          <h1 className="text-2xl font-bold font-display mb-1">{t.auth.welcome}</h1>
          <p className="text-muted text-sm">{t.auth.signUpSubtitle}</p>
        </div>

        <Card className="p-6 sm:p-8">
          {/* Role Selection */}
          <div className="mb-6">
            <label className="text-sm font-semibold mb-3 block">{t.auth.role}</label>
            <div className="grid grid-cols-3 gap-2">
              {roles.map(r => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`p-3 rounded-xl border text-center transition-all ${role === r.id ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 ring-2 ring-brand-500/20' : 'border-base hover:border-brand-300 dark:hover:border-brand-700'}`}
                >
                  <div className={`w-8 h-8 rounded-lg mx-auto mb-2 flex items-center justify-center ${role === r.id ? 'bg-brand-600 text-white' : 'bg-ink-100 dark:bg-ink-800 text-muted'}`}>
                    {r.icon}
                  </div>
                  <p className="text-xs font-semibold">{r.label}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-muted mt-2">{roles.find(r => r.id === role)?.desc}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="text-sm font-semibold mb-1.5 block">{t.auth.fullName}</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl surface border ${errors.fullName ? 'border-error-500' : 'border-base'} text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20`}
                placeholder="Aziz Toshmatov"
              />
              {errors.fullName && <p className="text-error-500 text-xs mt-1">{errors.fullName}</p>}
            </div>

            {/* Phone */}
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

            {/* Email */}
            <div>
              <label className="text-sm font-semibold mb-1.5 block">{t.auth.emailOptional}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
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

            {/* Confirm Password */}
            <div>
              <label className="text-sm font-semibold mb-1.5 block">{t.auth.confirmPassword}</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type={showConfirm ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full pl-11 pr-11 py-3 rounded-xl surface border ${errors.confirmPassword ? 'border-error-500' : 'border-base'} text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20`}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink-700 dark:hover:text-ink-200" aria-label={showConfirm ? t.auth.hidePassword : t.auth.showPassword}>
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-error-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer">
              <button
                type="button"
                onClick={() => setAgreed(!agreed)}
                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${agreed ? 'bg-brand-600 border-brand-600' : 'border-ink-300 dark:border-ink-600 hover:border-brand-400'}`}
                role="checkbox"
                aria-checked={agreed}
              >
                {agreed && <Check size={14} className="text-white" />}
              </button>
              <span className="text-sm text-muted">{t.auth.termsAgree}</span>
            </label>
            {errors.terms && <p className="text-error-500 text-xs">{errors.terms}</p>}

            <Button type="submit" variant="primary" fullWidth size="lg">{t.auth.createAccount}</Button>
          </form>

          <p className="text-center text-sm text-muted mt-5">
            {t.auth.haveAccount} <Link to="/signin" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">{t.auth.signIn}</Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
