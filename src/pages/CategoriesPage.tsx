import { useState } from 'react';
import { Grid3x3, Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CategoryCard } from '@/components/cards';
import { SearchInput, SectionHeader, EmptyState } from '@/components/ui';
import { categories } from '@/data/mockData';

export function CategoriesPage() {
  const { t, locale } = useApp();
  const [query, setQuery] = useState('');

  const filtered = categories.filter(c =>
    c.name[locale].toLowerCase().includes(query.toLowerCase()) ||
    c.slug.includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold font-display mb-2">{t.nav.categories}</h1>
        <p className="text-muted">{t.home.browseCategoriesDesc}</p>
      </div>

      <div className="mb-8 max-w-md">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder={`${t.search.search} ${t.nav.categories.toLowerCase()}...`}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Grid3x3 size={28} />}
          title={t.search.noResults}
          description={t.search.noResultsDesc}
          action={<button onClick={() => setQuery('')} className="text-brand-600 dark:text-brand-400 font-semibold text-sm hover:underline">{t.search.clearAll}</button>}
        />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(cat => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
    </div>
  );
}
