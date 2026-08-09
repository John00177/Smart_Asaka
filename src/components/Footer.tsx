import { useState } from 'react';
import { Send } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link } from '@/router/Router';
import { Button } from '@/components/ui';

export function Footer() {
  const { t } = useApp();
  const [email, setEmail] = useState('');

  const quickLinks = [
    { label: t.nav.businesses, to: '/businesses' },
    { label: t.nav.categories, to: '/categories' },
    { label: t.nav.events, to: '/events' },
    { label: t.nav.about, to: '/about' },
  ];

  const businessLinks = [
    { label: t.home.listYourBusiness, to: '/signup' },
    { label: t.nav.dashboard, to: '/dashboard/business' },
    { label: 'Advertising', to: '/contact' },
    { label: 'Premium', to: '/contact' },
  ];

  const supportLinks = [
    { label: t.nav.contact, to: '/contact' },
    { label: 'Help Center', to: '/contact' },
    { label: t.footer.privacy, to: '/contact' },
    { label: t.footer.terms, to: '/contact' },
  ];

  return (
    <footer className="surface border-t border-base mt-20">
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 sm:p-12 text-center sm:text-left relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="max-w-md">
              <h3 className="text-white text-xl font-bold font-display mb-2">{t.footer.newsletter}</h3>
              <p className="text-brand-100 text-sm">{t.footer.newsletterDesc}</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 w-full lg:w-auto max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.footer.emailPlaceholder}
                className="flex-1 lg:w-64 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-brand-200 text-sm focus:outline-none focus:border-white/40 focus:ring-2 focus:ring-white/20"
              />
              <Button variant="highlight" type="submit" className="shrink-0">
                <Send size={16} /> {t.footer.subscribe}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-soft">
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                  <path d="M16 6L8 10v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10v-6L16 6z" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/>
                  <circle cx="16" cy="15" r="3" fill="#0ac9a8"/>
                </svg>
              </div>
              <span className="font-display font-bold text-lg">
                Smart<span className="text-brand-600 dark:text-brand-400">Asaka</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">{t.footer.aboutDesc}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-muted text-sm hover:text-brand-600 dark:hover:text-brand-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Business */}
          <div>
            <h4 className="font-semibold text-sm mb-4">{t.footer.forBusiness}</h4>
            <ul className="space-y-2.5">
              {businessLinks.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-muted text-sm hover:text-brand-600 dark:hover:text-brand-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-sm mb-4">{t.footer.support}</h4>
            <ul className="space-y-2.5">
              {supportLinks.map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-muted text-sm hover:text-brand-600 dark:hover:text-brand-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-base flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">© 2025 Smart Asaka. {t.footer.rights}.</p>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/contact" className="text-muted hover:text-brand-600 dark:hover:text-brand-400 transition-colors">{t.footer.privacy}</Link>
            <Link to="/contact" className="text-muted hover:text-brand-600 dark:hover:text-brand-400 transition-colors">{t.footer.terms}</Link>
            <Link to="/contact" className="text-muted hover:text-brand-600 dark:hover:text-brand-400 transition-colors">{t.footer.cookies}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
