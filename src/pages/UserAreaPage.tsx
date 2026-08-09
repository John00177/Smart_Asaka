import { useState } from 'react';
import { User, Heart, Star, Settings, LogOut, Mail, Phone, Globe, Sun, Moon, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link, useRouter } from '@/router/Router';
import { Button, Card, Badge, StarRating, EmptyState, ImagePlaceholder } from '@/components/ui';
import { BusinessCard } from '@/components/cards';
import { businesses, reviews, mockUsers, getCategoryById } from '@/data/mockData';
import type { Locale } from '@/data/mockData';

type Tab = 'profile' | 'saved' | 'reviews' | 'settings';

export function UserAreaPage() {
  const { t, locale, setLocale, theme, toggleTheme, favorites, currentUser, setCurrentUser, toast } = useApp();
  const { navigate } = useRouter();
  const [tab, setTab] = useState<Tab>('profile');

  const user = mockUsers[0];
  const savedBusinesses = businesses.filter(b => favorites.includes(b.id));
  const userReviews = reviews.slice(0, 3);

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'profile', label: t.user.profile, icon: <User size={18} /> },
    { id: 'saved', label: t.user.savedBusinesses, icon: <Heart size={18} /> },
    { id: 'reviews', label: t.user.myReviews, icon: <Star size={18} /> },
    { id: 'settings', label: t.user.settings, icon: <Settings size={18} /> },
  ];

  const handleLogout = () => {
    setCurrentUser(null);
    toast('Logged out successfully', 'info');
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <Card className="p-5 sticky top-20">
            <div className="flex items-center gap-3 mb-5 pb-5 border-b border-base">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-lg shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="font-bold truncate">{currentUser?.name || user.name}</p>
                <p className="text-muted text-xs">{t.user.memberSince} {new Date(user.joinedDate).getFullYear()}</p>
              </div>
            </div>
            <nav className="space-y-1">
              {tabs.map(tb => (
                <button
                  key={tb.id}
                  onClick={() => setTab(tb.id)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === tb.id ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400' : 'hover:bg-ink-50 dark:hover:bg-ink-800 text-ink-700 dark:text-ink-200'}`}
                >
                  {tb.icon}
                  {tb.label}
                  <ChevronRight size={14} className="ml-auto text-muted" />
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-950/30 transition-colors"
              >
                <LogOut size={18} /> {t.user.logout}
              </button>
            </nav>
          </Card>
        </aside>

        {/* Main */}
        <div className="lg:col-span-3">
          {tab === 'profile' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold font-display mb-4">{t.user.profile}</h2>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-2xl">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{currentUser?.name || user.name}</h3>
                    <p className="text-muted text-sm">{user.phone}</p>
                    <Badge variant="brand" className="mt-1 capitalize">{user.role}</Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-base">
                  <div>
                    <p className="text-muted text-xs">{t.user.savedBusinesses}</p>
                    <p className="text-xl font-bold font-display">{savedBusinesses.length}</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">{t.user.myReviews}</p>
                    <p className="text-xl font-bold font-display">{userReviews.length}</p>
                  </div>
                  <div>
                    <p className="text-muted text-xs">{t.user.joined}</p>
                    <p className="text-xl font-bold font-display">{new Date(user.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {tab === 'saved' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.user.savedBusinesses}</h2>
              {savedBusinesses.length === 0 ? (
                <EmptyState
                  icon={<Heart size={28} />}
                  title={t.user.noSaved}
                  description={t.user.noSavedDesc}
                  action={<Link to="/businesses"><Button variant="primary">{t.nav.businesses}</Button></Link>}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {savedBusinesses.map(biz => <BusinessCard key={biz.id} business={biz} />)}
                </div>
              )}
            </div>
          )}

          {tab === 'reviews' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.user.myReviews}</h2>
              {userReviews.length === 0 ? (
                <EmptyState
                  icon={<Star size={28} />}
                  title={t.user.noReviews}
                  description={t.user.noReviewsDesc}
                />
              ) : (
                <div className="space-y-4">
                  {userReviews.map(review => {
                    const biz = businesses.find(b => b.id === review.businessId);
                    const cat = biz ? getCategoryById(biz.categoryId) : null;
                    return (
                      <Card key={review.id} className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            {biz && <Link to={`/business/${biz.slug}`} className="font-bold hover:text-brand-600 dark:hover:text-brand-400 transition-colors">{biz.name}</Link>}
                            {cat && <p className="text-muted text-xs">{cat.name[locale]}</p>}
                          </div>
                          <StarRating rating={review.rating} size={14} />
                        </div>
                        <p className="text-sm text-muted leading-relaxed">{review.text[locale]}</p>
                        <p className="text-xs text-muted mt-2">{review.date}</p>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'settings' && (
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-xl font-bold font-display mb-4">{t.user.accountSettings}</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold mb-1.5 block">{t.user.name}</label>
                    <input type="text" defaultValue={currentUser?.name || user.name} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-1.5 block">{t.user.phone}</label>
                    <input type="tel" defaultValue={user.phone} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-1.5 block">{t.user.email}</label>
                    <input type="email" defaultValue={user.email} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">{t.user.language}</h3>
                <div className="flex gap-2">
                  {(['uz', 'ru', 'en'] as Locale[]).map(l => (
                    <button key={l} onClick={() => setLocale(l)} className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors capitalize ${locale === l ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400' : 'border-base hover:border-brand-400'}`}>
                      {l === 'uz' ? 'O\'zbek' : l === 'ru' ? 'Русский' : 'English'}
                    </button>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">{t.user.theme}</h3>
                <div className="flex gap-3">
                  <button onClick={() => theme !== 'light' && toggleTheme()} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${theme === 'light' ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400' : 'border-base hover:border-brand-400'}`}>
                    <Sun size={16} /> {t.user.light}
                  </button>
                  <button onClick={() => theme !== 'dark' && toggleTheme()} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors ${theme === 'dark' ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400' : 'border-base hover:border-brand-400'}`}>
                    <Moon size={16} /> {t.user.dark}
                  </button>
                </div>
              </Card>

              <Button variant="primary" onClick={() => toast('Settings saved', 'success')}>{t.user.save}</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
