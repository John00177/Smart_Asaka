import { useState, useMemo, useEffect } from 'react';
import { SlidersHorizontal, X, Star, MapPin, Clock, Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useRouter } from '@/router/Router';
import { BusinessCard } from '@/components/cards';
import { Button, Card, Badge, SearchInput, Pagination, EmptyState, Skeleton, Drawer } from '@/components/ui';
import { businesses, categories, cities, isBusinessOpenNow } from '@/data/mockData';

const ITEMS_PER_PAGE = 6;

export function BusinessSearchPage() {
  const { t, locale } = useApp();
  const { path } = useRouter();

  // Parse initial query from URL
  const urlParams = new URLSearchParams(path.split('?')[1] || '');
  const [query, setQuery] = useState(urlParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [minRating, setMinRating] = useState(0);
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [openNow, setOpenNow] = useState(false);
  const [sortBy, setSortBy] = useState('relevance');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [query, selectedCategory, minRating, selectedCity, openNow, sortBy]);

  const filtered = useMemo(() => {
    let result = [...businesses];

    if (query) {
      const q = query.toLowerCase();
      result = result.filter(b =>
        b.name.toLowerCase().includes(q) ||
        b.description[locale].toLowerCase().includes(q) ||
        b.tags.some(tag => tag.includes(q))
      );
    }
    if (selectedCategory) result = result.filter(b => b.categoryId === selectedCategory);
    if (minRating > 0) result = result.filter(b => b.rating >= minRating);
    if (selectedCity) result = result.filter(b => b.city === selectedCity);
    if (openNow) result = result.filter(b => isBusinessOpenNow(b.hours));

    switch (sortBy) {
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'reviews': result.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }
    return result;
  }, [query, selectedCategory, minRating, selectedCity, openNow, sortBy, locale]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const activeFilters: { label: string; onClear: () => void }[] = [];
  if (selectedCategory) activeFilters.push({ label: categories.find(c => c.id === selectedCategory)?.name[locale] || '', onClear: () => setSelectedCategory('') });
  if (minRating > 0) activeFilters.push({ label: `${minRating}+ ★`, onClear: () => setMinRating(0) });
  if (selectedCity) activeFilters.push({ label: selectedCity, onClear: () => setSelectedCity('') });
  if (openNow) activeFilters.push({ label: t.search.openNow, onClear: () => setOpenNow(false) });

  const clearAll = () => {
    setSelectedCategory('');
    setMinRating(0);
    setSelectedCity('');
    setOpenNow(false);
    setSortBy('relevance');
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h4 className="font-semibold text-sm mb-3">{t.search.category}</h4>
        <select
          value={selectedCategory}
          onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }}
          className="w-full px-3 py-2.5 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500"
        >
          <option value="">{t.search.allCategories}</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name[locale]}</option>)}
        </select>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-semibold text-sm mb-3">{t.search.rating}</h4>
        <div className="space-y-2">
          {[0, 3, 4, 4.5].map(r => (
            <button
              key={r}
              onClick={() => { setMinRating(r); setPage(1); }}
              className={`flex items-center gap-2 w-full px-3 py-2 rounded-lg text-sm transition-colors ${minRating === r ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 font-semibold' : 'hover:bg-ink-50 dark:hover:bg-ink-800'}`}
            >
              {r === 0 ? <span>{t.common.all}</span> : <><Star size={14} className="fill-highlight-400 text-highlight-400" /> {r}+</>}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div>
        <h4 className="font-semibold text-sm mb-3">{t.search.location}</h4>
        <select
          value={selectedCity}
          onChange={(e) => { setSelectedCity(e.target.value); setPage(1); }}
          className="w-full px-3 py-2.5 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500"
        >
          <option value="">{t.search.allLocations}</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Open Now */}
      <div>
        <label className="flex items-center gap-3 cursor-pointer">
          <button
            onClick={() => { setOpenNow(!openNow); setPage(1); }}
            className={`relative w-11 h-6 rounded-full transition-colors ${openNow ? 'bg-brand-600' : 'bg-ink-200 dark:bg-ink-700'}`}
            role="switch"
            aria-checked={openNow}
          >
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${openNow ? 'translate-x-5' : ''}`} />
          </button>
          <span className="text-sm font-medium flex items-center gap-1.5">
            <Clock size={14} /> {t.search.openNow}
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-bold font-display mb-2">{t.nav.businesses}</h1>
        <p className="text-muted">{t.search.results}: {filtered.length}</p>
      </div>

      {/* Search bar */}
      <div className="mb-6 flex gap-3">
        <div className="flex-1 max-w-xl">
          <SearchInput value={query} onChange={(v) => { setQuery(v); setPage(1); }} placeholder={t.search.placeholder} />
        </div>
        <Button variant="outline" onClick={() => setMobileFiltersOpen(true)} className="lg:hidden">
          <SlidersHorizontal size={18} /> {t.search.filters}
        </Button>
      </div>

      <div className="flex gap-6">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <Card className="p-5 sticky top-20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm">{t.search.filters}</h3>
              {activeFilters.length > 0 && (
                <button onClick={clearAll} className="text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline">{t.search.clearAll}</button>
              )}
            </div>
            <FilterContent />
          </Card>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Sort + Active Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500"
            >
              <option value="relevance">{t.search.relevance}</option>
              <option value="rating">{t.search.ratingDesc}</option>
              <option value="name">{t.search.nameAsc}</option>
              <option value="reviews">{t.search.reviews}</option>
            </select>

            {activeFilters.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                {activeFilters.map((f, i) => (
                  <button
                    key={i}
                    onClick={f.onClear}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300 text-xs font-semibold border border-brand-200 dark:border-brand-800 hover:bg-brand-100 dark:hover:bg-brand-900/40 transition-colors"
                  >
                    {f.label} <X size={12} />
                  </button>
                ))}
                <button onClick={clearAll} className="text-xs text-muted hover:text-error-500 font-medium">{t.search.clearAll}</button>
              </div>
            )}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="surface rounded-2xl border border-base overflow-hidden">
                  <Skeleton className="aspect-[16/10] rounded-none" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-2/3" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <EmptyState
              icon={<Search size={28} />}
              title={t.search.noResults}
              description={t.search.noResultsDesc}
              action={<Button variant="outline" onClick={clearAll}>{t.search.clearAll}</Button>}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginated.map(biz => (
                  <BusinessCard key={biz.id} business={biz} />
                ))}
              </div>
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer open={mobileFiltersOpen} onClose={() => setMobileFiltersOpen(false)}>
        <div className="p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-lg">{t.search.filters}</h3>
            <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close"><X size={20} /></button>
          </div>
          <FilterContent />
          <Button fullWidth className="mt-6" onClick={() => setMobileFiltersOpen(false)}>
            {t.common.confirm}
          </Button>
        </div>
      </Drawer>
    </div>
  );
}
