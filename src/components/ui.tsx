import { type ReactNode, type ButtonHTMLAttributes, useEffect } from 'react';
import { X, AlertCircle, CheckCircle2, Info, Star, ChevronLeft, ChevronRight, Heart, Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link } from '@/router/Router';

// ===== Button =====
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'highlight';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  fullWidth?: boolean;
}

export function Button({ variant = 'primary', size = 'md', children, className = '', fullWidth, ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 ease-smooth disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]';
  const sizes: Record<ButtonSize, string> = {
    sm: 'text-sm px-3.5 py-2',
    md: 'text-sm px-5 py-2.5',
    lg: 'text-base px-6 py-3.5',
  };
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 shadow-soft hover:shadow-card',
    secondary: 'bg-ink-100 dark:bg-ink-800 text-ink-900 dark:text-ink-50 hover:bg-ink-200 dark:hover:bg-ink-700',
    outline: 'border border-base text-ink-800 dark:text-ink-100 hover:bg-ink-50 dark:hover:bg-ink-800 hover:border-brand-300 dark:hover:border-brand-700',
    ghost: 'text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-800',
    danger: 'bg-error-600 text-white hover:bg-error-700 shadow-soft',
    highlight: 'bg-highlight-500 text-ink-950 hover:bg-highlight-400 shadow-soft hover:shadow-card font-bold',
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`} {...props}>
      {children}
    </button>
  );
}

// ===== Card =====
export function Card({ children, className = '', hover = false, onClick }: { children: ReactNode; className?: string; hover?: boolean; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`surface rounded-2xl shadow-card border border-base ${hover ? 'transition-all duration-200 ease-smooth hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

// ===== Badge =====
type BadgeVariant = 'brand' | 'accent' | 'highlight' | 'success' | 'warning' | 'error' | 'neutral' | 'verified';
export function Badge({ variant = 'neutral', children, className = '', icon }: { variant?: BadgeVariant; children: ReactNode; className?: string; icon?: ReactNode }) {
  const variants: Record<BadgeVariant, string> = {
    brand: 'bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-800',
    accent: 'bg-accent-50 dark:bg-accent-950/50 text-accent-700 dark:text-accent-300 border-accent-200 dark:border-accent-800',
    highlight: 'bg-highlight-50 dark:bg-highlight-950/50 text-highlight-700 dark:text-highlight-300 border-highlight-200 dark:border-highlight-800',
    success: 'bg-success-50 dark:bg-success-950/50 text-success-700 dark:text-success-300 border-success-200 dark:border-success-800',
    warning: 'bg-warning-50 dark:bg-warning-950/50 text-warning-700 dark:text-warning-300 border-warning-200 dark:border-warning-800',
    error: 'bg-error-50 dark:bg-error-950/50 text-error-700 dark:text-error-300 border-error-200 dark:border-error-800',
    neutral: 'bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 border-ink-200 dark:border-ink-700',
    verified: 'bg-brand-600 text-white border-transparent',
  };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${variants[variant]} ${className}`}>
      {icon}{children}
    </span>
  );
}

// ===== Star Rating =====
export function StarRating({ rating, size = 16, interactive = false, onChange }: { rating: number; size?: number; interactive?: boolean; onChange?: (r: number) => void }) {
  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(star)}
            className={interactive ? 'cursor-pointer transition-transform hover:scale-110' : 'cursor-default'}
            aria-label={`${star} star`}
          >
            <Star
              size={size}
              className={filled ? 'fill-highlight-400 text-highlight-400' : 'text-ink-300 dark:text-ink-600'}
            />
          </button>
        );
      })}
    </div>
  );
}

// ===== Modal =====
export function Modal({ open, onClose, children, title, maxWidth = 'max-w-lg' }: { open: boolean; onClose: () => void; children: ReactNode; title?: string; maxWidth?: string }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`relative surface rounded-2xl shadow-pop border border-base w-full ${maxWidth} animate-scale-in max-h-[90vh] overflow-y-auto`}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-base">
            <h3 className="text-lg font-bold font-display">{title}</h3>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors" aria-label="Close">
              <X size={20} className="text-muted" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

// ===== Drawer =====
export function Drawer({ open, onClose, children, side = 'right', widthClass = 'w-80' }: { open: boolean; onClose: () => void; children: ReactNode; side?: 'right' | 'left'; widthClass?: string }) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      return () => { document.body.style.overflow = ''; };
    }
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`absolute top-0 ${side === 'right' ? 'right-0' : 'left-0'} bottom-0 ${widthClass} surface border-${side === 'right' ? 'l' : 'r'} border-base shadow-pop animate-slide-in-right overflow-y-auto`}>
        {children}
      </div>
    </div>
  );
}

// ===== Toast Container =====
export function ToastContainer() {
  const { toasts, dismissToast } = useApp();
  const icons = { success: <CheckCircle2 size={20} />, error: <AlertCircle size={20} />, info: <Info size={20} /> };
  const colors = {
    success: 'text-success-600 dark:text-success-400',
    error: 'text-error-600 dark:text-error-400',
    info: 'text-brand-600 dark:text-brand-400',
  };
  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 max-w-sm">
      {toasts.map(t => (
        <div
          key={t.id}
          className="surface rounded-xl shadow-pop border border-base px-4 py-3 flex items-center gap-3 animate-slide-up"
        >
          <span className={colors[t.type]}>{icons[t.type]}</span>
          <p className="text-sm font-medium flex-1">{t.message}</p>
          <button onClick={() => dismissToast(t.id)} className="text-muted hover:text-ink-900 dark:hover:text-ink-50" aria-label="Dismiss">
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

// ===== Skeleton =====
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton rounded-lg ${className}`} />;
}

// ===== Empty State =====
export function EmptyState({ icon, title, description, action }: { icon: ReactNode; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-ink-100 dark:bg-ink-800 flex items-center justify-center mb-4 text-muted">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-1">{title}</h3>
      <p className="text-muted text-sm max-w-sm mb-6">{description}</p>
      {action}
    </div>
  );
}

// ===== Error State =====
export function ErrorState({ title, description, onRetry }: { title: string; description: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-error-50 dark:bg-error-950/50 flex items-center justify-center mb-4 text-error-500">
        <AlertCircle size={28} />
      </div>
      <h3 className="text-lg font-bold mb-1">{title}</h3>
      <p className="text-muted text-sm max-w-sm mb-6">{description}</p>
      {onRetry && <Button variant="outline" onClick={onRetry}>{/* retry icon */} Retry</Button>}
    </div>
  );
}

// ===== Favorite Button =====
export function FavoriteButton({ id, size = 20, className = '' }: { id: string; size?: number; className?: string }) {
  const { isFavorite, toggleFavorite, toast, t } = useApp();
  const fav = isFavorite(id);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id);
        toast(fav ? 'Removed from favorites' : 'Added to favorites', 'success');
      }}
      className={`p-2 rounded-lg transition-colors hover:bg-ink-100 dark:hover:bg-ink-800 ${className}`}
      aria-label={fav ? t.business.saved : t.business.save}
    >
      <Heart
        size={size}
        className={fav ? 'fill-error-500 text-error-500' : 'text-ink-400 dark:text-ink-500'}
      />
    </button>
  );
}

// ===== Pagination =====
export function Pagination({ page, totalPages, onPageChange }: { page: number; totalPages: number; onPageChange: (p: number) => void }) {
  if (totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="p-2 rounded-lg surface border border-base hover:bg-ink-50 dark:hover:bg-ink-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${p === page ? 'bg-brand-600 text-white shadow-soft' : 'surface border border-base hover:bg-ink-50 dark:hover:bg-ink-800'}`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="p-2 rounded-lg surface border border-base hover:bg-ink-50 dark:hover:bg-ink-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}

// ===== Search Input =====
export function SearchInput({ value, onChange, placeholder, onSubmit, className = '' }: { value: string; onChange: (v: string) => void; placeholder?: string; onSubmit?: () => void; className?: string }) {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit?.(); }}
      className={`relative flex items-center ${className}`}
    >
      <Search size={18} className="absolute left-3.5 text-muted pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-11 pr-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
      />
    </form>
  );
}

// ===== Back Link =====
export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
      <ChevronLeft size={16} />
      {label}
    </Link>
  );
}

// ===== Image Placeholder =====
export function ImagePlaceholder({ seed, className = '', rounded = 'rounded-xl' }: { seed: string; className?: string; rounded?: string }) {
  // Generate a gradient based on the seed
  const hash = seed.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const hue1 = hash % 360;
  const hue2 = (hash * 7) % 360;
  return (
    <div
      className={`${rounded} bg-gradient-to-br flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundImage: `linear-gradient(135deg, hsl(${hue1}, 65%, 55%), hsl(${hue2}, 65%, 45%))` }}
    >
      <div className="text-white/30 font-display font-bold text-4xl tracking-wider">
        {seed.slice(0, 2).toUpperCase()}
      </div>
    </div>
  );
}

// ===== Section Header =====
export function SectionHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <h2 className="text-2xl font-bold font-display">{title}</h2>
        {description && <p className="text-muted text-sm mt-1">{description}</p>}
      </div>
      {action}
    </div>
  );
}
