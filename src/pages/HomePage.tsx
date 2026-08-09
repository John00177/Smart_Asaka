import { useState } from 'react';
import { Search, TrendingUp, ArrowRight, Sparkles, Building2, Users, Star, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link, useRouter } from '@/router/Router';
import { Button, Card, SectionHeader, ImagePlaceholder, Badge } from '@/components/ui';
import { CategoryCard, BusinessCard, EventCard, AdBanner } from '@/components/cards';
import { categories, businesses, events, ads } from '@/data/mockData';

export function HomePage() {
  const { t, locale } = useApp();
  const { navigate } = useRouter();
  const [searchValue, setSearchValue] = useState('');

  const featuredCategories = categories.filter(c => c.featured);
  const featuredBusinesses = businesses.filter(b => b.promoted).slice(0, 6);
  const upcomingEvents = events.slice(0, 4);
  const homepageAds = ads.filter(a => a.placement === 'homepage-banner' && a.active);

  const stats = [
    { label: t.home.statsBusinesses, value: '1,200+', icon: <Building2 size={20} /> },
    { label: t.home.statsCategories, value: '16', icon: <Sparkles size={20} /> },
    { label: t.home.statsReviews, value: '8,500+', icon: <Star size={20} /> },
    { label: t.home.statsCities, value: '8', icon: <MapPin size={20} /> },
  ];

  const handleSearch = () => {
    navigate(`/businesses?q=${encodeURIComponent(searchValue)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-800 to-ink-950" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-highlight-500/10 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="highlight" className="mb-6 bg-highlight-400/90 text-ink-950 border-transparent">
              <Sparkles size={12} /> Andijan → Nationwide
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-white leading-[1.1] mb-5 text-balance">
              {t.home.heroTitle}
            </h1>
            <p className="text-brand-100 text-lg mb-8 max-w-2xl mx-auto text-balance">
              {t.home.heroSubtitle}
            </p>

            {/* Search */}
            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-2 p-2 surface rounded-2xl shadow-pop">
                <div className="relative flex-1">
                  <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder={t.home.searchPlaceholder}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl surface-2 border-0 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                  />
                </div>
                <Button variant="primary" size="lg" onClick={handleSearch} className="shrink-0">
                  <Search size={18} /> {t.search.button}
                </Button>
              </div>
              {/* Quick tags */}
              <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
                <span className="text-brand-200 text-xs">{t.search.category}:</span>
                {featuredCategories.slice(0, 4).map(cat => (
                  <Link key={cat.id} to={`/category/${cat.slug}`}>
                    <span className="text-xs font-medium text-brand-100 hover:text-white px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                      {cat.name[locale]}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-5xl mx-auto">
            {stats.map((stat, i) => (
              <div key={i} className="surface rounded-2xl p-5 shadow-card border border-base text-center animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-3">
                  {stat.icon}
                </div>
                <p className="text-2xl font-bold font-display">{stat.value}</p>
                <p className="text-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Categories */}
        <section className="py-16">
          <SectionHeader
            title={t.home.browseCategories}
            description={t.home.browseCategoriesDesc}
            action={<Link to="/categories"><Button variant="ghost" size="sm">{t.home.viewAll} <ArrowRight size={16} /></Button></Link>}
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {featuredCategories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </section>

        {/* Ad Banner */}
        <section className="pb-16">
          <AdBanner ads={homepageAds} />
        </section>

        {/* Featured Businesses */}
        <section className="py-8">
          <SectionHeader
            title={t.home.featuredBusinesses}
            description={t.home.featuredBusinessesDesc}
            action={<Link to="/businesses"><Button variant="ghost" size="sm">{t.home.viewAll} <ArrowRight size={16} /></Button></Link>}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBusinesses.map(biz => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="py-16">
          <SectionHeader
            title={t.home.upcomingEvents}
            description={t.home.upcomingEventsDesc}
            action={<Link to="/events"><Button variant="ghost" size="sm">{t.home.viewAll} <ArrowRight size={16} /></Button></Link>}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEvents.map(evt => (
              <EventCard key={evt.id} event={evt} />
            ))}
          </div>
        </section>

        {/* CTA: List Your Business */}
        <section className="pb-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-8 sm:p-12 lg:p-16">
            <div className="absolute inset-0 bg-grid-pattern opacity-30" />
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-highlight-400/15 blur-3xl" />
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="max-w-xl text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-white mb-3">{t.home.listYourBusiness}</h2>
                <p className="text-brand-100 text-base">{t.home.listYourBusinessDesc}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link to="/signup">
                  <Button variant="highlight" size="lg" className="bg-highlight-400 hover:bg-highlight-300">
                    {t.home.listCta} <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                    {t.nav.about}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
