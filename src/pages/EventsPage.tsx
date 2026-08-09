import { useState, useMemo, useEffect } from 'react';
import { Calendar, MapPin, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { EventCard } from '@/components/cards';
import { Button, Card, Badge, Pagination, EmptyState, Skeleton, Drawer } from '@/components/ui';
import { events, cities } from '@/data/mockData';

const ITEMS_PER_PAGE = 6;

export function EventsPage() {
  const { t, locale } = useApp();
  const [type, setType] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [city, setCity] = useState('');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [type, dateFilter, city]);

  const eventTypes = ['conference', 'workshop', 'festival', 'networking', 'expo'];

  const filtered = useMemo(() => {
    let result = [...events];
    if (type) result = result.filter(e => e.type === type);
    if (city) result = result.filter(e => e.city === city);
    if (dateFilter === 'today') result = result.filter(e => new Date(e.date).toDateString() === new Date().toDateString());
    if (dateFilter === 'week') {
      const weekFromNow = new Date();
      weekFromNow.setDate(weekFromNow.getDate() + 7);
      result = result.filter(e => new Date(e.date) <= weekFromNow);
    }
    if (dateFilter === 'month') {
      const monthFromNow = new Date();
      monthFromNow.setMonth(monthFromNow.getMonth() + 1);
      result = result.filter(e => new Date(e.date) <= monthFromNow);
    }
    return result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [type, dateFilter, city]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-sm mb-3">{t.events.type}</h4>
        <div className="space-y-2">
          <button onClick={() => { setType(''); setPage(1); }} className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${type === '' ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 font-semibold' : 'hover:bg-ink-50 dark:hover:bg-ink-800'}`}>
            {t.events.allTypes}
          </button>
          {eventTypes.map(tp => (
            <button key={tp} onClick={() => { setType(tp); setPage(1); }} className={`block w-full text-left px-3 py-2 rounded-lg text-sm capitalize transition-colors ${type === tp ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 font-semibold' : 'hover:bg-ink-50 dark:hover:bg-ink-800'}`}>
              {tp}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-sm mb-3">{t.events.date}</h4>
        <select value={dateFilter} onChange={(e) => { setDateFilter(e.target.value); setPage(1); }} className="w-full px-3 py-2.5 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500">
          <option value="">{t.events.allDates}</option>
          <option value="today">{t.common.today}</option>
          <option value="week">{t.common.thisWeek}</option>
          <option value="month">{t.common.thisMonth}</option>
        </select>
      </div>
      <div>
        <h4 className="font-semibold text-sm mb-3">{t.events.location}</h4>
        <select value={city} onChange={(e) => { setCity(e.target.value); setPage(1); }} className="w-full px-3 py-2.5 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500">
          <option value="">{t.search.allLocations}</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold font-display mb-2">{t.events.title}</h1>
        <p className="text-muted">{t.events.subtitle}</p>
      </div>

      <div className="flex gap-6">
        <aside className="hidden lg:block w-64 shrink-0">
          <Card className="p-5 sticky top-20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm">{t.search.filters}</h3>
              {(type || dateFilter || city) && (
                <button onClick={() => { setType(''); setDateFilter(''); setCity(''); }} className="text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline">{t.search.clearAll}</button>
              )}
            </div>
            <FilterContent />
          </Card>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-5">
            <Button variant="outline" onClick={() => setMobileFiltersOpen(true)} className="lg:hidden">
              <SlidersHorizontal size={18} /> {t.search.filters}
            </Button>
            <span className="text-muted text-sm">{filtered.length} {t.search.results}</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="surface rounded-2xl border border-base overflow-hidden">
                  <Skeleton className="aspect-[16/9] rounded-none" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <EmptyState
              icon={<Calendar size={28} />}
              title={t.events.noEvents}
              description={t.events.noEventsDesc}
              action={<Button variant="outline" onClick={() => { setType(''); setDateFilter(''); setCity(''); }}>{t.search.clearAll}</Button>}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginated.map(evt => <EventCard key={evt.id} event={evt} />)}
              </div>
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      <Drawer open={mobileFiltersOpen} onClose={() => setMobileFiltersOpen(false)}>
        <div className="p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-lg">{t.search.filters}</h3>
            <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close"><X size={20} /></button>
          </div>
          <FilterContent />
          <Button fullWidth className="mt-6" onClick={() => setMobileFiltersOpen(false)}>{t.common.confirm}</Button>
        </div>
      </Drawer>
    </div>
  );
}
