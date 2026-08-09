import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Heart, Globe, Search, ChevronDown, User, Shield, Store } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link, useRouter } from '@/router/Router';
import { Button } from '@/components/ui';
import type { Locale } from '@/data/mockData';

export function Navbar() {
  const { t, theme, toggleTheme, locale, setLocale, favorites, currentUser } = useApp();
  const { navigate, path } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.businesses, to: '/businesses' },
    { label: t.nav.categories, to: '/categories' },
    { label: t.nav.events, to: '/events' },
    { label: t.nav.about, to: '/about' },
    { label: t.nav.contact, to: '/contact' },
  ];

  const languages: { code: Locale; label: string }[] = [
    { code: 'uz', label: 'O\'zbek' },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
  ];

  const handleSearch = () => {
    navigate(`/businesses?q=${encodeURIComponent(searchValue)}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'glass shadow-soft border-b border-base' : 'bg-transparent'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-soft">
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
                  <path d="M16 6L8 10v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10v-6L16 6z" stroke="white" strokeWidth="2.5" strokeLinejoin="round"/>
                  <circle cx="16" cy="15" r="3" fill="#0ac9a8"/>
                </svg>
              </div>
              <span className="font-display font-bold text-lg tracking-tight">
                Smart<span className="text-brand-600 dark:text-brand-400">Asaka</span>
              </span>
            </Link>

            {/* Desktop Search */}
            <div className="hidden lg:block flex-1 max-w-md mx-8">
              <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="relative">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder={t.search.placeholder}
                  className="w-full pl-11 pr-4 py-2.5 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                />
              </form>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${path === link.to ? 'text-brand-600 dark:text-brand-400' : 'text-ink-700 dark:text-ink-200 hover:text-brand-600 dark:hover:text-brand-400'}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 ml-2">
              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-1 px-2.5 py-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                  aria-label="Language"
                >
                  <Globe size={18} className="text-ink-600 dark:text-ink-300" />
                  <span className="text-xs font-semibold uppercase">{locale}</span>
                  <ChevronDown size={14} className="text-muted" />
                </button>
                {langOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setLangOpen(false)} />
                    <div className="absolute right-0 mt-2 w-36 surface rounded-xl shadow-pop border border-base py-1 z-20 animate-scale-in">
                      {languages.map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => { setLocale(lang.code); setLangOpen(false); }}
                          className={`w-full text-left px-3 py-2 text-sm font-medium transition-colors ${locale === lang.code ? 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30' : 'hover:bg-ink-50 dark:hover:bg-ink-800'}`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon size={18} className="text-ink-600" /> : <Sun size={18} className="text-highlight-400" />}
              </button>

              {/* Favorites */}
              <Link to="/favorites" className="relative p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors" aria-label={t.nav.favorites}>
                <Heart size={18} className="text-ink-600 dark:text-ink-300" />
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-error-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Auth Buttons */}
              {currentUser ? (
                <Link to={currentUser.role === 'business' ? '/dashboard/business' : currentUser.role === 'admin' ? '/dashboard/admin' : '/account'}>
                  <Button variant="secondary" size="sm" className="hidden sm:inline-flex">
                    <User size={16} /> {t.nav.dashboard}
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/signin" className="hidden sm:block">
                    <Button variant="ghost" size="sm">{t.nav.signIn}</Button>
                  </Link>
                  <Link to="/signup" className="hidden sm:block">
                    <Button variant="primary" size="sm">{t.nav.signUp}</Button>
                  </Link>
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                aria-label="Menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-ink-950/50 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setMobileOpen(false)} />
        <div className={`absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] surface border-l border-base shadow-pop overflow-y-auto transition-transform duration-300 ease-smooth ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex items-center justify-between px-4 py-4 border-b border-base">
            <span className="font-display font-bold text-lg">Menu</span>
            <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800" aria-label="Close menu">
              <X size={22} />
            </button>
          </div>

          {/* Mobile Search */}
          <div className="px-4 py-3">
            <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }} className="relative">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder={t.search.placeholder}
                className="w-full pl-11 pr-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500"
              />
            </form>
          </div>

          {/* Mobile Nav Links */}
          <div className="px-3 py-2">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-3 rounded-lg text-sm font-medium transition-colors ${path === link.to ? 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30' : 'hover:bg-ink-50 dark:hover:bg-ink-800'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Auth */}
          <div className="px-4 py-3 border-t border-base space-y-2">
            {currentUser ? (
              <Link to={currentUser.role === 'business' ? '/dashboard/business' : currentUser.role === 'admin' ? '/dashboard/admin' : '/account'} onClick={() => setMobileOpen(false)}>
                <Button variant="secondary" fullWidth>{t.nav.dashboard}</Button>
              </Link>
            ) : (
              <>
                <Link to="/signin" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" fullWidth>{t.nav.signIn}</Button>
                </Link>
                <Link to="/signup" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" fullWidth>{t.nav.signUp}</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
