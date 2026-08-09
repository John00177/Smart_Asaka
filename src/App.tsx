import { AppProvider } from '@/context/AppContext';
import { RouterProvider, useRouter, matchRoute, Link } from '@/router/Router';
import { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ToastContainer } from '@/components/ui';
import { HomePage } from '@/pages/HomePage';
import { CategoriesPage } from '@/pages/CategoriesPage';
import { BusinessSearchPage } from '@/pages/BusinessSearchPage';
import { BusinessProfilePage } from '@/pages/BusinessProfilePage';
import { EventsPage } from '@/pages/EventsPage';
import { EventDetailPage } from '@/pages/EventDetailPage';
import { SignInPage } from '@/pages/SignInPage';
import { SignUpPage } from '@/pages/SignUpPage';
import { UserAreaPage } from '@/pages/UserAreaPage';
import { BusinessDashboardPage } from '@/pages/BusinessDashboardPage';
import { AdminDashboardPage } from '@/pages/AdminDashboardPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { useApp } from '@/context/AppContext';
import { Heart } from 'lucide-react';
import { BusinessCard } from '@/components/cards';
import { EmptyState, Button } from '@/components/ui';
import { businesses } from '@/data/mockData';

function FavoritesPage() {
  const { t, favorites } = useApp();
  const saved = businesses.filter(b => favorites.includes(b.id));
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl sm:text-4xl font-bold font-display mb-2">{t.nav.favorites}</h1>
      <p className="text-muted mb-8">{saved.length} {t.search.results}</p>
      {saved.length === 0 ? (
        <EmptyState
          icon={<Heart size={28} />}
          title={t.user.noSaved}
          description={t.user.noSavedDesc}
          action={<Link to="/businesses"><Button variant="primary">{t.nav.businesses}</Button></Link>}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {saved.map(biz => <BusinessCard key={biz.id} business={biz} />)}
        </div>
      )}
    </div>
  );
}

function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold font-display mb-4">About Smart Asaka</h1>
      <p className="text-muted text-lg leading-relaxed mb-6">
        Smart Asaka is Uzbekistan's premium business directory and marketplace platform. Launching in Andijan and scaling nationwide, we connect customers with trusted local businesses — from restaurants and shops to medical centers and professional services.
      </p>
      <p className="text-muted text-lg leading-relaxed mb-6">
        Our mission is to make every business in Uzbekistan discoverable, trusted, and growing. We provide business owners with powerful tools to manage their presence, engage with customers, and reach new audiences.
      </p>
      <p className="text-muted text-lg leading-relaxed">
        Built with modern technology and a deep understanding of the local market, Smart Asaka is your gateway to the businesses of Uzbekistan.
      </p>
    </div>
  );
}

function ContactPage() {
  const { toast } = useApp();
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold font-display mb-4">Contact Us</h1>
      <p className="text-muted mb-8">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold mb-1.5 block">Name</label>
          <input type="text" className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" placeholder="Your name" />
        </div>
        <div>
          <label className="text-sm font-semibold mb-1.5 block">Email</label>
          <input type="email" className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" placeholder="you@example.com" />
        </div>
        <div>
          <label className="text-sm font-semibold mb-1.5 block">Message</label>
          <textarea rows={5} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none" placeholder="Your message" />
        </div>
        <Button variant="primary" onClick={() => toast('Message sent successfully!', 'success')}>Send Message</Button>
      </div>
    </div>
  );
}

function Routes() {
  const { path, setParams } = useRouter();
  const cleanPath = path.split('?')[0];

  const categoryMatch = matchRoute('/category/:slug', cleanPath);
  const businessMatch = matchRoute('/business/:slug', cleanPath);
  const eventMatch = matchRoute('/events/:slug', cleanPath);
  const matchedParams = categoryMatch || businessMatch || eventMatch || {};

  useEffect(() => { setParams(matchedParams); }, [path]);

  let page: React.ReactNode;

  if (matchRoute('/', cleanPath)) page = <HomePage />;
  else if (matchRoute('/businesses', cleanPath)) page = <BusinessSearchPage />;
  else if (matchRoute('/categories', cleanPath)) page = <CategoriesPage />;
  else if (categoryMatch) page = <CategoriesPage />;
  else if (businessMatch) page = <BusinessProfilePage />;
  else if (matchRoute('/events', cleanPath)) page = <EventsPage />;
  else if (eventMatch) page = <EventDetailPage />;
  else if (matchRoute('/signin', cleanPath)) page = <SignInPage />;
  else if (matchRoute('/signup', cleanPath)) page = <SignUpPage />;
  else if (matchRoute('/account', cleanPath)) page = <UserAreaPage />;
  else if (matchRoute('/favorites', cleanPath)) page = <FavoritesPage />;
  else if (matchRoute('/dashboard/business', cleanPath)) page = <BusinessDashboardPage />;
  else if (matchRoute('/dashboard/admin', cleanPath)) page = <AdminDashboardPage />;
  else if (matchRoute('/about', cleanPath)) page = <AboutPage />;
  else if (matchRoute('/contact', cleanPath)) page = <ContactPage />;
  else page = <NotFoundPage />;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{page}</main>
      <Footer />
      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <RouterProvider>
        <Routes />
      </RouterProvider>
    </AppProvider>
  );
}

export default App;
