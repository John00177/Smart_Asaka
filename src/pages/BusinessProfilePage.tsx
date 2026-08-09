import { useState } from 'react';
import { Phone, MapPin, Globe, Share2, Clock, BadgeCheck, ChevronLeft, ChevronRight, X, ThumbsUp, Reply, Star, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useParams, Link, useRouter } from '@/router/Router';
import { Button, Card, Badge, StarRating, BackLink, ImagePlaceholder, EmptyState } from '@/components/ui';
import { SidebarAd } from '@/components/cards';
import { getBusinessBySlug, getCategoryById, getReviewsByBusiness, isBusinessOpenNow, dayNames, getRatingDistribution, ads } from '@/data/mockData';

export function BusinessProfilePage() {
  const { slug } = useParams();
  const { t, locale, toast, isFavorite, toggleFavorite } = useApp();
  const { navigate } = useRouter();
  const business = getBusinessBySlug(slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!business) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <EmptyState
          icon={<MapPin size={28} />}
          title={t.common.notFound}
          description={t.common.notFoundDesc}
          action={<Link to="/businesses"><Button variant="primary">{t.common.goHome}</Button></Link>}
        />
      </div>
    );
  }

  const category = getCategoryById(business.categoryId);
  const bizReviews = getReviewsByBusiness(business.id);
  const isOpen = isBusinessOpenNow(business.hours);
  const dist = getRatingDistribution(business.id);
  const fav = isFavorite(business.id);
  const sidebarAd = ads.find(a => a.placement === 'sidebar' && a.active);
  const profileAd = ads.find(a => a.placement === 'business-profile' && a.active);
  const today = new Date().getDay();

  const handleShare = () => {
    toast('Link copied to clipboard', 'success');
  };

  const handleSubmitReview = () => {
    if (reviewRating === 0) { toast('Please select a rating', 'error'); return; }
    toast('Review submitted successfully!', 'success');
    setReviewRating(0);
    setReviewText('');
    setShowReviewForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BackLink to="/businesses" label={t.nav.businesses} />

      {/* Header */}
      <div className="mt-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl sm:text-4xl font-bold font-display">{business.name}</h1>
              {business.verified && (
                <BadgeCheck size={24} className="text-brand-600 dark:text-brand-400 shrink-0" />
              )}
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              {category && <Link to={`/category/${category.slug}`}><Badge variant="brand">{category.name[locale]}</Badge></Link>}
              <div className="flex items-center gap-1.5">
                <StarRating rating={business.rating} size={16} />
                <span className="font-semibold text-sm">{business.rating}</span>
                <span className="text-muted text-sm">({business.reviewCount} {t.business.reviews2})</span>
              </div>
              <span className={`inline-flex items-center gap-1 text-sm font-semibold ${isOpen ? 'text-success-600 dark:text-success-400' : 'text-muted'}`}>
                <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-success-500 animate-pulse' : 'bg-ink-400'}`} />
                {isOpen ? t.business.openNow : t.business.closedNow}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => { toggleFavorite(business.id); toast(fav ? 'Removed from favorites' : 'Added to favorites'); }}>
              {fav ? t.business.saved : t.business.save}
            </Button>
            <Button variant="outline" onClick={handleShare}><Share2 size={16} /> {t.business.share}</Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Gallery */}
          <section>
            <h2 className="text-xl font-bold font-display mb-4">{t.business.gallery}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {business.photos.map((photo, i) => (
                <button
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  className={`relative overflow-hidden rounded-xl group ${i === 0 ? 'col-span-2 sm:col-span-2 row-span-2 aspect-square' : 'aspect-square'}`}
                >
                  <ImagePlaceholder seed={photo} className="w-full h-full group-hover:scale-105 transition-transform duration-300" rounded="rounded-xl" />
                  <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/10 transition-colors" />
                </button>
              ))}
            </div>
          </section>

          {/* About */}
          <section>
            <h2 className="text-xl font-bold font-display mb-3">{t.business.about}</h2>
            <Card className="p-5">
              <p className="text-muted leading-relaxed">{business.description[locale]}</p>
              {business.features.length > 0 && (
                <div className="mt-4 pt-4 border-t border-base">
                  <h3 className="font-semibold text-sm mb-3">{t.business.features}</h3>
                  <div className="flex flex-wrap gap-2">
                    {business.features.map(f => (
                      <span key={f} className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-ink-50 dark:bg-ink-800 text-ink-600 dark:text-ink-300">
                        <CheckCircle2 size={12} className="text-success-500" /> {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </section>

          {/* Hours */}
          <section>
            <h2 className="text-xl font-bold font-display mb-3">{t.business.hours}</h2>
            <Card className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className={isOpen ? 'text-success-500' : 'text-muted'} />
                <span className={`font-semibold text-sm ${isOpen ? 'text-success-600 dark:text-success-400' : 'text-muted'}`}>
                  {isOpen ? t.business.openNow : t.business.closedNow}
                </span>
              </div>
              <table className="w-full">
                <tbody>
                  {business.hours.map((h) => (
                    <tr key={h.day} className={h.day === today ? 'bg-brand-50/50 dark:bg-brand-950/20' : ''}>
                      <td className="py-2.5 text-sm font-medium capitalize">
                        {dayNames[h.day][locale]}
                        {h.day === today && <span className="ml-2 text-xs text-brand-600 dark:text-brand-400 font-bold">• Today</span>}
                      </td>
                      <td className="py-2.5 text-sm text-right text-muted">
                        {h.closed ? <span className="text-error-500">{t.business.closedNow}</span> : `${h.open} — ${h.close}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </section>

          {/* Reviews */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold font-display">{t.business.reviews} ({business.reviewCount})</h2>
              <Button variant="primary" size="sm" onClick={() => setShowReviewForm(!showReviewForm)}>
                {t.business.writeReview}
              </Button>
            </div>

            {/* Write Review Form */}
            {showReviewForm && (
              <Card className="p-5 mb-4 animate-slide-up">
                <div className="mb-4">
                  <label className="text-sm font-semibold mb-2 block">{t.business.rating}</label>
                  <StarRating rating={reviewRating} size={28} interactive onChange={setReviewRating} />
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder={t.business.writeReview}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none"
                />
                <div className="flex gap-2 mt-3">
                  <Button variant="primary" onClick={handleSubmitReview}>{t.common.save}</Button>
                  <Button variant="ghost" onClick={() => setShowReviewForm(false)}>{t.common.cancel}</Button>
                </div>
              </Card>
            )}

            {/* Rating Distribution */}
            <Card className="p-5 mb-4">
              <div className="flex items-center gap-6 mb-4">
                <div className="text-center">
                  <p className="text-4xl font-bold font-display">{business.rating}</p>
                  <StarRating rating={business.rating} size={14} />
                  <p className="text-muted text-xs mt-1">{business.reviewCount} {t.business.reviews2}</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map(star => {
                    const count = dist[star as keyof typeof dist];
                    const pct = business.reviewCount > 0 ? (count / business.reviewCount) * 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs w-3 text-muted">{star}</span>
                        <Star size={10} className="fill-highlight-400 text-highlight-400" />
                        <div className="flex-1 h-1.5 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
                          <div className="h-full rounded-full bg-highlight-400 transition-all duration-500" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-muted w-6 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            {/* Review Cards */}
            {bizReviews.length === 0 ? (
              <EmptyState
                icon={<Star size={28} />}
                title={t.user.noReviews}
                description={t.user.noReviewsDesc}
              />
            ) : (
              <div className="space-y-4">
                {bizReviews.map(review => (
                  <Card key={review.id} className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-sm">
                          {review.authorName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{review.authorName}</p>
                          <p className="text-muted text-xs">{review.date}</p>
                        </div>
                      </div>
                      <StarRating rating={review.rating} size={14} />
                    </div>
                    <p className="text-sm leading-relaxed mb-3">{review.text[locale]}</p>
                    <div className="flex items-center gap-4">
                      <button className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                        <ThumbsUp size={14} /> {t.business.helpful} ({review.helpful})
                      </button>
                    </div>
                    {review.ownerResponse && (
                      <div className="mt-4 pl-4 border-l-2 border-brand-200 dark:border-brand-800">
                        <div className="flex items-center gap-2 mb-1">
                          <Reply size={14} className="text-brand-600 dark:text-brand-400" />
                          <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">{t.business.ownerResponse}</span>
                          <span className="text-muted text-xs">• {review.ownerResponse.date}</span>
                        </div>
                        <p className="text-sm text-muted">{review.ownerResponse.text[locale]}</p>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact */}
          <Card className="p-5 sticky top-20">
            <h3 className="font-bold text-sm mb-4">{t.business.contact}</h3>
            <div className="space-y-3">
              <a href={`tel:${business.phone}`} className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-lg bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted">{t.business.call}</p>
                  <p className="text-sm font-medium group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{business.phone}</p>
                </div>
              </a>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent-50 dark:bg-accent-950/40 text-accent-600 dark:text-accent-400 flex items-center justify-center">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted">{t.business.location}</p>
                  <p className="text-sm font-medium">{business.address}, {business.city}</p>
                </div>
              </div>
              {business.website && (
                <a href={business.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-lg bg-highlight-50 dark:bg-highlight-950/40 text-highlight-600 dark:text-highlight-400 flex items-center justify-center">
                    <Globe size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{t.business.website}</p>
                    <p className="text-sm font-medium group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">Visit website</p>
                  </div>
                </a>
              )}
            </div>

            <div className="mt-5 space-y-2">
              <Button variant="primary" fullWidth onClick={() => window.open(`tel:${business.phone}`)}>
                <Phone size={16} /> {t.business.call}
              </Button>
              <Button variant="outline" fullWidth>
                <MapPin size={16} /> {t.business.directions}
              </Button>
            </div>
          </Card>

          {/* Map Placeholder */}
          <Card className="overflow-hidden">
            <div className="aspect-[4/3] bg-gradient-to-br from-brand-100 to-accent-100 dark:from-brand-950 dark:to-accent-950 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-pattern opacity-20" />
              <div className="relative text-center">
                <div className="w-12 h-12 rounded-full bg-brand-600 flex items-center justify-center mx-auto mb-2 shadow-pop animate-pulse">
                  <MapPin size={24} className="text-white" />
                </div>
                <p className="text-sm font-medium">{business.city}</p>
                <p className="text-xs text-muted">{business.lat}, {business.lng}</p>
              </div>
            </div>
          </Card>

          {/* Ad */}
          {sidebarAd && <SidebarAd ad={sidebarAd} />}
        </div>
      </div>

      {/* Profile Banner Ad */}
      {profileAd && (
        <div className="mt-8">
          <Card className="overflow-hidden">
            <div className="relative bg-gradient-to-r from-highlight-500/20 to-brand-500/20 p-6 flex items-center justify-between gap-4">
              <div>
                <Badge variant="highlight" className="mb-2">{t.home.sponsored}</Badge>
                <h3 className="font-bold text-lg">{profileAd.title[locale]}</h3>
                <p className="text-muted text-sm">{profileAd.subtitle[locale]}</p>
              </div>
              <Link to={profileAd.link}>
                <Button variant="highlight">{profileAd.ctaText[locale]}</Button>
              </Link>
            </div>
          </Card>
        </div>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink-950/90 backdrop-blur-sm animate-fade-in" onClick={() => setLightboxIndex(null)} />
          <button className="absolute top-4 right-4 p-2 rounded-lg glass text-white hover:bg-white/10 z-10" onClick={() => setLightboxIndex(null)} aria-label="Close">
            <X size={24} />
          </button>
          <button
            className="absolute left-4 p-2 rounded-lg glass text-white hover:bg-white/10 z-10"
            onClick={() => setLightboxIndex(Math.max(0, lightboxIndex - 1))}
            aria-label="Previous"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="relative max-w-3xl w-full aspect-video">
            <ImagePlaceholder seed={business.photos[lightboxIndex]} className="w-full h-full" rounded="rounded-2xl" />
          </div>
          <button
            className="absolute right-4 p-2 rounded-lg glass text-white hover:bg-white/10 z-10"
            onClick={() => setLightboxIndex(Math.min(business.photos.length - 1, lightboxIndex + 1))}
            aria-label="Next"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
