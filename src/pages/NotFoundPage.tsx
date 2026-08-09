import { Compass, Home } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link } from '@/router/Router';
import { Button } from '@/components/ui';

export function NotFoundPage() {
  const { t } = useApp();
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 rounded-3xl bg-brand-50 dark:bg-brand-950/40 flex items-center justify-center mx-auto mb-6">
          <Compass size={40} className="text-brand-500" />
        </div>
        <h1 className="text-6xl font-bold font-display text-brand-600 dark:text-brand-400 mb-2">404</h1>
        <h2 className="text-xl font-bold mb-2">{t.common.notFound}</h2>
        <p className="text-muted text-sm mb-8">{t.common.notFoundDesc}</p>
        <Link to="/">
          <Button variant="primary" size="lg">
            <Home size={18} /> {t.common.goHome}
          </Button>
        </Link>
      </div>
    </div>
  );
}
