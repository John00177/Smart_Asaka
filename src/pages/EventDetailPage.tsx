import { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Share2, Tag, Building2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useParams, Link } from '@/router/Router';
import { Button, Card, Badge, BackLink, ImagePlaceholder, EmptyState } from '@/components/ui';
import { getEventBySlug, getBusinessById } from '@/data/mockData';

export function EventDetailPage() {
  const { slug } = useParams();
  const { t, locale, toast } = useApp();
  const event = getEventBySlug(slug);
  const [rsvped, setRsvped] = useState(false);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <EmptyState
          icon={<Calendar size={28} />}
          title={t.common.notFound}
          description={t.common.notFoundDesc}
          action={<Link to="/events"><Button variant="primary">{t.common.goHome}</Button></Link>}
        />
      </div>
    );
  }

  const organizer = getBusinessById(event.organizerBusinessId);
  const date = new Date(event.date);
  const dateStr = date.toLocaleDateString(locale === 'uz' ? 'uz-UZ' : locale === 'ru' ? 'ru-RU' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const capacityPct = Math.round((event.attendees / event.capacity) * 100);

  const handleRSVP = () => {
    setRsvped(!rsvped);
    toast(rsvped ? 'RSVP cancelled' : 'You\'re going to this event!', 'success');
  };

  const handleShare = () => {
    toast('Link copied to clipboard', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BackLink to="/events" label={t.events.title} />

      {/* Hero Image */}
      <div className="mt-6 mb-8 relative rounded-3xl overflow-hidden aspect-[21/9] shadow-card">
        <ImagePlaceholder seed={event.image} className="w-full h-full" rounded="rounded-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <Badge variant="highlight" className="mb-3 capitalize">{event.type}</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white mb-3 max-w-2xl">{event.title[locale]}</h1>
          <div className="flex items-center gap-4 flex-wrap text-white/90">
            <span className="flex items-center gap-1.5 text-sm"><Calendar size={16} /> {dateStr}</span>
            <span className="flex items-center gap-1.5 text-sm"><Clock size={16} /> {event.time}</span>
            <span className="flex items-center gap-1.5 text-sm"><MapPin size={16} /> {event.location}, {event.city}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-6">
          <section>
            <h2 className="text-xl font-bold font-display mb-3">{t.events.description}</h2>
            <Card className="p-5">
              <p className="text-muted leading-relaxed">{event.description[locale]}</p>
              {event.tags.length > 0 && (
                <div className="mt-4 pt-4 border-t border-base flex flex-wrap gap-2">
                  {event.tags.map(tag => <Badge key={tag} variant="neutral">#{tag}</Badge>)}
                </div>
              )}
            </Card>
          </section>

          {/* Organizer */}
          {organizer && (
            <section>
              <h2 className="text-xl font-bold font-display mb-3">{t.events.organizer}</h2>
              <Link to={`/business/${organizer.slug}`}>
                <Card hover className="p-5 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                    <ImagePlaceholder seed={organizer.photos[0]} className="w-full h-full" rounded="rounded-xl" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold truncate">{organizer.name}</h3>
                    <p className="text-muted text-sm truncate">{organizer.address}, {organizer.city}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm">
                    <span className="font-bold">{organizer.rating}</span>
                    <span className="text-highlight-400">★</span>
                  </div>
                </Card>
              </Link>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-5 sticky top-20">
            <div className="space-y-4 mb-5">
              <div className="flex items-center justify-between">
                <span className="text-muted text-sm">{t.events.details}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                  <Tag size={16} />
                </div>
                <div>
                  <p className="text-xs text-muted">{t.common.from}</p>
                  <p className="font-bold">{event.price === 0 ? t.events.free : `${event.price.toLocaleString()} so'm`}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent-50 dark:bg-accent-950/40 text-accent-600 dark:text-accent-400 flex items-center justify-center">
                  <Users size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted">{t.events.attendees}</p>
                  <p className="font-bold">{event.attendees} / {event.capacity}</p>
                  <div className="mt-1 h-1.5 rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden">
                    <div className="h-full rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${capacityPct}%` }} />
                  </div>
                </div>
              </div>
            </div>

            <Button variant={rsvped ? 'secondary' : 'primary'} fullWidth onClick={handleRSVP} className="mb-2">
              {rsvped ? t.events.rsvped : t.events.rsvp}
            </Button>
            <Button variant="outline" fullWidth onClick={handleShare}>
              <Share2 size={16} /> {t.events.share}
            </Button>
          </Card>

          {/* Map */}
          <Card className="overflow-hidden">
            <div className="aspect-[4/3] bg-gradient-to-br from-brand-100 to-accent-100 dark:from-brand-950 dark:to-accent-950 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-pattern opacity-20" />
              <div className="relative text-center">
                <div className="w-12 h-12 rounded-full bg-accent-600 flex items-center justify-center mx-auto mb-2 shadow-pop animate-pulse">
                  <MapPin size={24} className="text-white" />
                </div>
                <p className="text-sm font-medium">{event.location}</p>
                <p className="text-xs text-muted">{event.city}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
