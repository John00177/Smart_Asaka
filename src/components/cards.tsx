import { useState } from 'react';
import { MapPin, BadgeCheck, ExternalLink, Clock, Calendar, Users, Tag, TrendingUp, Eye, MousePointerClick, Megaphone } from 'lucide-react';
import { Link } from '@/router/Router';
import { Card, Badge, StarRating, FavoriteButton, ImagePlaceholder } from '@/components/ui';
import { useApp } from '@/context/AppContext';
import * as Icons from 'lucide-react';
import type { Business, EventItem, Category, AdItem } from '@/data/mockData';
import { isBusinessOpenNow, getCategoryById } from '@/data/mockData';

// ===== Category Card =====
export function CategoryCard({ category, onClick }: { category: Category; onClick?: () => void }) {
  const { locale } = useApp();
  const Icon = (Icons as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[category.icon] || Icons.Folder;
  const colorClasses: Record<string, string> = {
    brand: 'bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 group-hover:bg-brand-100 dark:group-hover:bg-brand-900/50',
    accent: 'bg-accent-50 dark:bg-accent-950/40 text-accent-600 dark:text-accent-400 group-hover:bg-accent-100 dark:group-hover:bg-accent-900/50',
    highlight: 'bg-highlight-50 dark:bg-highlight-950/40 text-highlight-600 dark:text-highlight-400 group-hover:bg-highlight-100 dark:group-hover:bg-highlight-900/50',
    error: 'bg-error-50 dark:bg-error-950/40 text-error-600 dark:text-error-400 group-hover:bg-error-100 dark:group-hover:bg-error-900/50',
    warning: 'bg-warning-50 dark:bg-warning-950/40 text-warning-600 dark:text-warning-400 group-hover:bg-warning-100 dark:group-hover:bg-warning-900/50',
    success: 'bg-success-50 dark:bg-success-950/40 text-success-600 dark:text-success-400 group-hover:bg-success-100 dark:group-hover:bg-success-900/50',
  };
  return (
    <Link to={`/category/${category.slug}`} onClick={onClick}>
      <Card hover className="group p-5 h-full">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${colorClasses[category.color] || colorClasses.brand}`}>
            <Icon size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm truncate">{category.name[locale]}</h3>
            <p className="text-muted text-xs mt-0.5">{category.businessCount} businesses</p>
          </div>
        </div>
      </Card>
    </Link>
  );
}

// ===== Business Card =====
export function BusinessCard({ business }: { business: Business }) {
  const { locale, t, isFavorite, toggleFavorite, toast } = useApp();
  const category = getCategoryById(business.categoryId);
  const isOpen = isBusinessOpenNow(business.hours);
  const fav = isFavorite(business.id);

  return (
    <Card hover className="group overflow-hidden h-full flex flex-col">
      {/* Image */}
      <Link to={`/business/${business.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-t-2xl">
        <ImagePlaceholder seed={business.photos[0]} className="w-full h-full group-hover:scale-105 transition-transform duration-300" rounded="rounded-none" />
        <div className="absolute top-3 left-3 flex gap-2">
          {business.verified && (
            <Badge variant="verified" icon={<BadgeCheck size={12} />}>{t.home.verified}</Badge>
          )}
          {business.sponsored && (
            <Badge variant="highlight">{t.home.sponsored}</Badge>
          )}
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(business.id);
            toast(fav ? 'Removed from favorites' : 'Added to favorites');
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-lg glass flex items-center justify-center transition-all hover:scale-110"
          aria-label={t.business.save}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={fav ? '#ef4444' : 'none'} stroke={fav ? '#ef4444' : 'currentColor'} strokeWidth="2" className={fav ? '' : 'text-white'}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </Link>

      {/* Content */}
      <Link to={`/business/${business.slug}`} className="flex-1 p-5 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-base leading-tight truncate">{business.name}</h3>
        </div>
        {category && <p className="text-muted text-xs mb-2">{category.name[locale]}</p>}

        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={business.rating} size={14} />
          <span className="text-sm font-semibold">{business.rating}</span>
          <span className="text-muted text-xs">({business.reviewCount})</span>
        </div>

        <div className="flex items-center gap-1.5 text-muted text-xs mb-1">
          <MapPin size={13} />
          <span className="truncate">{business.address}, {business.city}</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs mt-auto pt-2">
          <Clock size={13} className={isOpen ? 'text-success-500' : 'text-muted'} />
          <span className={isOpen ? 'text-success-600 dark:text-success-400 font-medium' : 'text-muted'}>
            {isOpen ? t.business.openNow : t.business.closedNow}
          </span>
        </div>
      </Link>
    </Card>
  );
}

// ===== Event Card =====
export function EventCard({ event }: { event: EventItem }) {
  const { locale, t } = useApp();
  const date = new Date(event.date);
  const month = date.toLocaleDateString(locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-US', { month: 'short' });
  const typeColors: Record<string, string> = {
    conference: 'brand', workshop: 'accent', festival: 'highlight', networking: 'success', expo: 'warning',
  };

  return (
    <Link to={`/events/${event.slug}`}>
      <Card hover className="group overflow-hidden h-full flex flex-col">
        <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
          <ImagePlaceholder seed={event.image} className="w-full h-full group-hover:scale-105 transition-transform duration-300" rounded="rounded-none" />
          <div className="absolute top-3 left-3">
            <div className="surface rounded-xl shadow-soft px-3 py-2 text-center min-w-[52px]">
              <p className="text-xs text-muted font-medium uppercase">{month}</p>
              <p className="text-xl font-bold font-display leading-none">{date.getDate()}</p>
            </div>
          </div>
          <div className="absolute top-3 right-3">
            <Badge variant={typeColors[event.type] as 'brand' || 'neutral'} className="capitalize">{event.type}</Badge>
          </div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-base leading-tight mb-2 line-clamp-2">{event.title[locale]}</h3>
          <div className="flex items-center gap-1.5 text-muted text-xs mb-1">
            <Clock size={13} />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted text-xs mb-3">
            <MapPin size={13} />
            <span className="truncate">{event.location}, {event.city}</span>
          </div>
          <div className="flex items-center justify-between mt-auto pt-2 border-t border-base">
            <span className={`text-sm font-bold ${event.price === 0 ? 'text-success-600 dark:text-success-400' : ''}`}>
              {event.price === 0 ? t.events.free : `${event.price.toLocaleString()} so'm`}
            </span>
            <span className="flex items-center gap-1 text-muted text-xs">
              <Users size={13} /> {event.attendees}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

// ===== Ad Banner (Homepage Carousel) =====
export function AdBanner({ ads: adList }: { ads: AdItem[] }) {
  const { locale, t } = useApp();
  const [current, setCurrent] = useState(0);

  if (!adList.length) return null;
  const ad = adList[current];

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-card">
      <div className="aspect-[21/8] bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 relative">
        <ImagePlaceholder seed={ad.image} className="absolute inset-0 w-full h-full opacity-20" rounded="rounded-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/40 to-transparent" />
        <div className="relative h-full flex items-center px-6 sm:px-10 lg:px-14">
          <div className="max-w-lg">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="highlight" className="mb-0">
                <Megaphone size={12} /> {t.home.promoted}
              </Badge>
            </div>
            <h3 className="text-white text-xl sm:text-2xl font-bold font-display mb-2">{ad.title[locale]}</h3>
            <p className="text-brand-100 text-sm mb-5">{ad.subtitle[locale]}</p>
            <Link to={ad.link}>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-highlight-500 text-ink-950 font-bold text-sm hover:bg-highlight-400 transition-all hover:shadow-card active:scale-95">
                {ad.ctaText[locale]}
                <ExternalLink size={14} />
              </button>
            </Link>
          </div>
        </div>
        {/* Dots */}
        {adList.length > 1 && (
          <div className="absolute bottom-4 right-6 flex gap-1.5">
            {adList.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-1.5 rounded-full transition-all ${i === current ? 'w-6 bg-white' : 'w-1.5 bg-white/40'}`}
                aria-label={`Ad ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ===== Sidebar Ad =====
export function SidebarAd({ ad }: { ad: AdItem }) {
  const { locale, t } = useApp();
  return (
    <div className="rounded-2xl overflow-hidden border border-base surface">
      <div className="px-3 py-2 bg-ink-50 dark:bg-ink-800 border-b border-base">
        <span className="text-xs font-semibold text-muted flex items-center gap-1">
          <Megaphone size={12} /> {t.home.promoted}
        </span>
      </div>
      <Link to={ad.link} className="block p-5 group">
        <div className="aspect-[16/9] rounded-xl overflow-hidden mb-3">
          <ImagePlaceholder seed={ad.image} className="w-full h-full group-hover:scale-105 transition-transform duration-300" rounded="rounded-xl" />
        </div>
        <h4 className="font-bold text-sm mb-1">{ad.title[locale]}</h4>
        <p className="text-muted text-xs mb-3">{ad.subtitle[locale]}</p>
        <span className="inline-flex items-center gap-1 text-brand-600 dark:text-brand-400 text-sm font-semibold group-hover:gap-2 transition-all">
          {ad.ctaText[locale]} <ExternalLink size={14} />
        </span>
      </Link>
    </div>
  );
}

// ===== Page Header Banner (shortened hero) =====
export function PageHeader({ title, subtitle, children }: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-800 to-ink-950" />
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-highlight-500/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-14">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white leading-tight mb-3 text-balance">{title}</h1>
        {subtitle && <p className="text-brand-100 text-base sm:text-lg max-w-2xl text-balance">{subtitle}</p>}
        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}

// ===== Stat Card (for dashboards) =====
export function StatCard({ label, value, icon, trend, color = 'brand' }: { label: string; value: string; icon: React.ReactNode; trend?: string; color?: string }) {
  const colorClasses: Record<string, string> = {
    brand: 'bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400',
    accent: 'bg-accent-50 dark:bg-accent-950/40 text-accent-600 dark:text-accent-400',
    highlight: 'bg-highlight-50 dark:bg-highlight-950/40 text-highlight-600 dark:text-highlight-400',
    success: 'bg-success-50 dark:bg-success-950/40 text-success-600 dark:text-success-400',
    warning: 'bg-warning-50 dark:bg-warning-950/40 text-warning-600 dark:text-warning-400',
    error: 'bg-error-50 dark:bg-error-950/40 text-error-600 dark:text-error-400',
  };
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClasses[color]}`}>
          {icon}
        </div>
        {trend && (
          <span className="flex items-center gap-1 text-xs font-semibold text-success-600 dark:text-success-400">
            <TrendingUp size={12} /> {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold font-display">{value}</p>
      <p className="text-muted text-sm mt-0.5">{label}</p>
    </Card>
  );
}
