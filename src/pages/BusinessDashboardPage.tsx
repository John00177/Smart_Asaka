import { useState } from 'react';
import { LayoutDashboard, Building2, Image, Clock, Star, Calendar, Megaphone, BarChart3, TrendingUp, Eye, MousePointerClick, Plus, Reply, Upload, Trash2, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Card, Button, Badge, StarRating, ImagePlaceholder, EmptyState } from '@/components/ui';
import { StatCard } from '@/components/cards';
import { businesses, reviews, events, getReviewsByBusiness, dayNames } from '@/data/mockData';

type Tab = 'overview' | 'profile' | 'photos' | 'hours' | 'reviews' | 'events' | 'ads' | 'analytics';

export function BusinessDashboardPage() {
  const { t, locale, toast } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const business = businesses[0];
  const bizReviews = getReviewsByBusiness(business.id);
  const bizEvents = events.filter(e => e.organizerBusinessId === business.id);

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: t.dashboard.overview, icon: <LayoutDashboard size={18} /> },
    { id: 'profile', label: t.dashboard.profile, icon: <Building2 size={18} /> },
    { id: 'photos', label: t.dashboard.photos, icon: <Image size={18} /> },
    { id: 'hours', label: t.dashboard.hours, icon: <Clock size={18} /> },
    { id: 'reviews', label: t.dashboard.reviews, icon: <Star size={18} /> },
    { id: 'events', label: t.dashboard.events, icon: <Calendar size={18} /> },
    { id: 'ads', label: t.dashboard.ads, icon: <Megaphone size={18} /> },
    { id: 'analytics', label: t.dashboard.analytics, icon: <BarChart3 size={18} /> },
  ];

  const handleReply = (reviewId: string) => {
    toast('Reply posted successfully', 'success');
    setReplyingTo(null);
    setReplyText('');
  };

  // Simple bar chart data
  const weeklyViews = [120, 180, 150, 220, 190, 280, 310];
  const maxView = Math.max(...weeklyViews);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl overflow-hidden">
          <ImagePlaceholder seed={business.photos[0]} className="w-full h-full" rounded="rounded-xl" />
        </div>
        <div>
          <h1 className="text-xl font-bold font-display">{business.name}</h1>
          <p className="text-muted text-sm">{t.nav.dashboard}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <Card className="p-3 sticky top-20">
            <nav className="space-y-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === item.id ? 'bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400' : 'hover:bg-ink-50 dark:hover:bg-ink-800 text-ink-700 dark:text-ink-200'}`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </nav>
          </Card>
        </aside>

        {/* Content */}
        <div className="lg:col-span-4">
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label={t.dashboard.totalViews} value="1,247" icon={<Eye size={20} />} trend="+12%" color="brand" />
                <StatCard label={t.dashboard.totalReviews} value={String(business.reviewCount)} icon={<Star size={20} />} trend="+8%" color="highlight" />
                <StatCard label={t.dashboard.avgRating} value={business.rating.toFixed(1)} icon={<TrendingUp size={20} />} trend="+0.2" color="success" />
                <StatCard label={t.dashboard.totalSaves} value="89" icon={<Star size={20} />} trend="+15%" color="accent" />
              </div>

              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">{t.dashboard.weeklyViews}</h3>
                <div className="flex items-end gap-2 h-40">
                  {weeklyViews.map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400 transition-all duration-500 hover:opacity-80" style={{ height: `${(v / maxView) * 100}%` }} />
                      <span className="text-xs text-muted">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">{t.dashboard.reviewDistribution}</h3>
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map(star => {
                    const count = star === 5 ? 2 : star === 4 ? 1 : 0;
                    const pct = business.reviewCount > 0 ? (count / business.reviewCount) * 100 : 0;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs w-3 text-muted">{star}</span>
                        <div className="flex-1 h-2 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
                          <div className="h-full rounded-full bg-highlight-400" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-muted w-6 text-right">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          )}

          {tab === 'profile' && (
            <Card className="p-6">
              <h2 className="text-xl font-bold font-display mb-4">{t.dashboard.editProfile}</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold mb-1.5 block">{t.dashboard.businessName}</label>
                  <input type="text" defaultValue={business.name} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1.5 block">{t.dashboard.description}</label>
                  <textarea defaultValue={business.description[locale]} rows={4} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold mb-1.5 block">{t.dashboard.phone}</label>
                    <input type="tel" defaultValue={business.phone} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold mb-1.5 block">{t.dashboard.website}</label>
                    <input type="url" defaultValue={business.website} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold mb-1.5 block">{t.dashboard.address}</label>
                  <input type="text" defaultValue={business.address} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
                </div>
                <Button variant="primary" onClick={() => toast('Profile saved', 'success')}>{t.dashboard.save}</Button>
              </div>
            </Card>
          )}

          {tab === 'photos' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-display">{t.dashboard.managePhotos}</h2>
                <Button variant="primary" size="sm"><Upload size={16} /> {t.dashboard.uploadPhoto}</Button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {business.photos.map((photo, i) => (
                  <div key={i} className="relative group">
                    <ImagePlaceholder seed={photo} className="w-full aspect-square" rounded="rounded-xl" />
                    <button onClick={() => toast('Photo deleted', 'info')} className="absolute top-2 right-2 w-8 h-8 rounded-lg glass flex items-center justify-center text-error-500 opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                <button className="aspect-square rounded-xl border-2 border-dashed border-base flex flex-col items-center justify-center gap-2 text-muted hover:border-brand-400 hover:text-brand-500 transition-colors">
                  <Plus size={24} />
                  <span className="text-xs font-medium">{t.dashboard.uploadPhoto}</span>
                </button>
              </div>
            </div>
          )}

          {tab === 'hours' && (
            <Card className="p-6">
              <h2 className="text-xl font-bold font-display mb-4">{t.dashboard.manageHours}</h2>
              <div className="space-y-3">
                {business.hours.map(h => (
                  <div key={h.day} className="flex items-center gap-4">
                    <span className="text-sm font-medium w-28 capitalize">{dayNames[h.day][locale]}</span>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked={!h.closed} className="rounded" />
                      <span className="text-xs text-muted">{t.admin.active}</span>
                    </label>
                    {!h.closed && (
                      <div className="flex items-center gap-2 flex-1">
                        <input type="time" defaultValue={h.open} className="px-3 py-2 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500" />
                        <span className="text-muted text-xs">—</span>
                        <input type="time" defaultValue={h.close} className="px-3 py-2 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <Button variant="primary" className="mt-4" onClick={() => toast('Hours saved', 'success')}>{t.dashboard.save}</Button>
            </Card>
          )}

          {tab === 'reviews' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.dashboard.reviews} ({bizReviews.length})</h2>
              {bizReviews.length === 0 ? (
                <EmptyState icon={<Star size={28} />} title={t.user.noReviews} description={t.user.noReviewsDesc} />
              ) : (
                <div className="space-y-4">
                  {bizReviews.map(review => (
                    <Card key={review.id} className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-sm">{review.authorName}</p>
                          <p className="text-muted text-xs">{review.date}</p>
                        </div>
                        <StarRating rating={review.rating} size={14} />
                      </div>
                      <p className="text-sm text-muted leading-relaxed mb-3">{review.text[locale]}</p>
                      {review.ownerResponse ? (
                        <div className="pl-4 border-l-2 border-brand-200 dark:border-brand-800">
                          <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mb-1">{t.business.ownerResponse}</p>
                          <p className="text-sm text-muted">{review.ownerResponse.text[locale]}</p>
                        </div>
                      ) : (
                        replyingTo === review.id ? (
                          <div className="mt-3">
                            <textarea
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              placeholder={t.dashboard.replyToReview}
                              rows={2}
                              className="w-full px-3 py-2 rounded-lg surface border border-base text-sm focus:outline-none focus:border-brand-500 resize-none"
                            />
                            <div className="flex gap-2 mt-2">
                              <Button size="sm" variant="primary" onClick={() => handleReply(review.id)}>{t.dashboard.save}</Button>
                              <Button size="sm" variant="ghost" onClick={() => setReplyingTo(null)}>{t.common.cancel}</Button>
                            </div>
                          </div>
                        ) : (
                          <button onClick={() => { setReplyingTo(review.id); setReplyText(''); }} className="inline-flex items-center gap-1.5 text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline">
                            <Reply size={14} /> {t.dashboard.replyToReview}
                          </button>
                        )
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'events' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-display">{t.dashboard.manageEvents}</h2>
                <Button variant="primary" size="sm"><Plus size={16} /> {t.dashboard.createEvent}</Button>
              </div>
              {bizEvents.length === 0 ? (
                <EmptyState icon={<Calendar size={28} />} title={t.events.noEvents} description={t.events.noEventsDesc} />
              ) : (
                <div className="space-y-3">
                  {bizEvents.map(evt => (
                    <Card key={evt.id} className="p-4 flex items-center gap-4">
                      <ImagePlaceholder seed={evt.image} className="w-16 h-16 shrink-0" rounded="rounded-xl" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm truncate">{evt.title[locale]}</h3>
                        <p className="text-muted text-xs">{evt.date} • {evt.attendees}/{evt.capacity} {t.events.attendees}</p>
                      </div>
                      <Badge variant={evt.attendees > 0 ? 'success' : 'neutral'}>{evt.attendees > 0 ? 'Active' : 'Draft'}</Badge>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'ads' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold font-display">{t.dashboard.adPerformance}</h2>
                <Button variant="primary" size="sm"><Plus size={16} /> {t.dashboard.createAd}</Button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label={t.dashboard.impressions} value="12,450" icon={<Eye size={20} />} trend="+18%" color="brand" />
                <StatCard label={t.dashboard.clicks} value="342" icon={<MousePointerClick size={20} />} trend="+9%" color="accent" />
                <StatCard label={t.dashboard.ctr} value="2.7%" icon={<TrendingUp size={20} />} trend="+0.3%" color="highlight" />
                <StatCard label={t.dashboard.views} value="8,920" icon={<Eye size={20} />} trend="+22%" color="success" />
              </div>
              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">Active Ads</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-3 rounded-xl surface-2">
                    <div className="w-12 h-12 rounded-lg overflow-hidden"><ImagePlaceholder seed="ad-business-listing" className="w-full h-full" rounded="rounded-lg" /></div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">Homepage Banner</p>
                      <p className="text-muted text-xs">Placement: Homepage • Status: Active</p>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-xl surface-2">
                    <div className="w-12 h-12 rounded-lg overflow-hidden"><ImagePlaceholder seed="ad-sidebar" className="w-full h-full" rounded="rounded-lg" /></div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">Sidebar Unit</p>
                      <p className="text-muted text-xs">Placement: Search • Status: Active</p>
                    </div>
                    <Badge variant="success">Active</Badge>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {tab === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold font-display">{t.dashboard.analytics}</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label={t.dashboard.totalViews} value="8,920" icon={<Eye size={20} />} trend="+22%" color="brand" />
                <StatCard label={t.dashboard.totalReviews} value={String(business.reviewCount)} icon={<Star size={20} />} trend="+8%" color="highlight" />
                <StatCard label={t.dashboard.avgRating} value={business.rating.toFixed(1)} icon={<TrendingUp size={20} />} trend="+0.2" color="success" />
                <StatCard label={t.dashboard.totalSaves} value="89" icon={<Star size={20} />} trend="+15%" color="accent" />
              </div>
              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">{t.dashboard.weeklyViews}</h3>
                <div className="flex items-end gap-2 h-48">
                  {weeklyViews.map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-xs font-semibold text-muted">{v}</span>
                      <div className="w-full rounded-t-lg bg-gradient-to-t from-brand-600 to-brand-400 transition-all duration-500 hover:opacity-80" style={{ height: `${(v / maxView) * 100}%` }} />
                      <span className="text-xs text-muted">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">{t.dashboard.ratingTrend}</h3>
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-bold font-display">{business.rating.toFixed(1)}</div>
                  <StarRating rating={business.rating} size={20} />
                  <Badge variant="success" className="ml-auto"><TrendingUp size={12} /> +0.2 this month</Badge>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
