import { useState } from 'react';
import { LayoutDashboard, Grid3x3, Building2, Star, Calendar, Megaphone, Users, Plus, Check, X, ArrowUp, ArrowDown, Edit2, Trash2, ShieldCheck, ShieldX } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Card, Button, Badge, StarRating, ImagePlaceholder, Modal } from '@/components/ui';
import { StatCard } from '@/components/cards';
import { categories, businesses, reviews, events, mockUsers, dayNames } from '@/data/mockData';
import * as Icons from 'lucide-react';
import type { Category } from '@/data/mockData';

type Tab = 'overview' | 'categories' | 'businesses' | 'reviews' | 'events' | 'ads' | 'users';

export function AdminDashboardPage() {
  const { t, locale, toast } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [catList, setCatList] = useState(categories);

  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: t.admin.overview, icon: <LayoutDashboard size={18} /> },
    { id: 'categories', label: t.admin.categories, icon: <Grid3x3 size={18} /> },
    { id: 'businesses', label: t.admin.businesses, icon: <Building2 size={18} /> },
    { id: 'reviews', label: t.admin.reviews, icon: <Star size={18} /> },
    { id: 'events', label: t.admin.events, icon: <Calendar size={18} /> },
    { id: 'ads', label: t.admin.ads, icon: <Megaphone size={18} /> },
    { id: 'users', label: t.admin.users, icon: <Users size={18} /> },
  ];

  const moveCategory = (index: number, dir: 'up' | 'down') => {
    const newIndex = dir === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= catList.length) return;
    const next = [...catList];
    [next[index], next[newIndex]] = [next[newIndex], next[index]];
    setCatList(next);
    toast('Category reordered', 'success');
  };

  const toggleCatActive = (id: string) => {
    setCatList(prev => prev.map(c => c.id === id ? { ...c, featured: !c.featured } : c));
    toast('Category status updated', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-error-500 to-error-700 flex items-center justify-center text-white">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h1 className="text-xl font-bold font-display">Admin Dashboard</h1>
          <p className="text-muted text-sm">Platform management</p>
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
                <StatCard label={t.admin.totalBusinesses} value={String(businesses.length)} icon={<Building2 size={20} />} trend="+3" color="brand" />
                <StatCard label={t.admin.totalUsers} value="2,847" icon={<Users size={20} />} trend="+12%" color="accent" />
                <StatCard label={t.admin.pendingVerifications} value="3" icon={<ShieldCheck size={20} />} color="warning" />
                <StatCard label={t.admin.pendingReviews} value="5" icon={<Star size={20} />} color="error" />
              </div>
              <Card className="p-6">
                <h3 className="font-bold text-sm mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {[
                    { text: 'New business registration: HomeCare Services', time: '2h ago', type: 'business' },
                    { text: 'New review on Andijan Grand Palace', time: '5h ago', type: 'review' },
                    { text: 'New event: Andijan Tech Conference', time: '1d ago', type: 'event' },
                    { text: 'User registered: Aziz Toshmatov', time: '2d ago', type: 'user' },
                  ].map((act, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-base last:border-0">
                      <div className="w-2 h-2 rounded-full bg-brand-500 shrink-0" />
                      <p className="text-sm flex-1">{act.text}</p>
                      <span className="text-xs text-muted">{act.time}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {tab === 'categories' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold font-display">{t.admin.manageCategories}</h2>
                <Button variant="primary" size="sm" onClick={() => { setEditingCat(null); setCatModalOpen(true); }}><Plus size={16} /> {t.admin.addCategory}</Button>
              </div>
              <Card className="overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-base">
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3"></th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">{t.admin.name}</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3 hidden sm:table-cell">{t.admin.icon}</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3 hidden sm:table-cell">Businesses</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">{t.admin.status}</th>
                      <th className="text-right text-xs font-semibold text-muted px-4 py-3">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {catList.map((cat, index) => {
                      const Icon = (Icons as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[cat.icon] || Icons.Folder;
                      return (
                        <tr key={cat.id} className="border-b border-base last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex flex-col gap-0.5">
                              <button onClick={() => moveCategory(index, 'up')} disabled={index === 0} className="text-muted hover:text-brand-500 disabled:opacity-30" aria-label="Move up"><ArrowUp size={14} /></button>
                              <button onClick={() => moveCategory(index, 'down')} disabled={index === catList.length - 1} className="text-muted hover:text-brand-500 disabled:opacity-30" aria-label="Move down"><ArrowDown size={14} /></button>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className={`w-8 h-8 rounded-lg bg-${cat.color}-50 dark:bg-${cat.color}-950/40 text-${cat.color}-600 dark:text-${cat.color}-400 flex items-center justify-center shrink-0`}>
                                <Icon size={16} />
                              </div>
                              <span className="font-medium text-sm">{cat.name[locale]}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 hidden sm:table-cell"><span className="text-xs text-muted font-mono">{cat.icon}</span></td>
                          <td className="px-4 py-3 hidden sm:table-cell"><span className="text-sm">{cat.businessCount}</span></td>
                          <td className="px-4 py-3"><Badge variant={cat.featured ? 'success' : 'neutral'}>{cat.featured ? t.admin.active : 'Inactive'}</Badge></td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-1">
                              <button onClick={() => { setEditingCat(cat); setCatModalOpen(true); }} className="p-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-700 text-muted hover:text-brand-500 transition-colors" aria-label="Edit"><Edit2 size={14} /></button>
                              <button onClick={() => toggleCatActive(cat.id)} className="p-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-700 text-muted hover:text-brand-500 transition-colors" aria-label="Toggle active">
                                {cat.featured ? <X size={14} /> : <Check size={14} />}
                              </button>
                              <button onClick={() => toast('Category deleted', 'info')} className="p-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-700 text-muted hover:text-error-500 transition-colors" aria-label="Delete"><Trash2 size={14} /></button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {tab === 'businesses' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.admin.businesses}</h2>
              <Card className="overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-base">
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">Business</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3 hidden sm:table-cell">Rating</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">{t.admin.status}</th>
                      <th className="text-right text-xs font-semibold text-muted px-4 py-3">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {businesses.map(biz => (
                      <tr key={biz.id} className="border-b border-base last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0"><ImagePlaceholder seed={biz.photos[0]} className="w-full h-full" rounded="rounded-lg" /></div>
                            <span className="font-medium text-sm truncate">{biz.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell"><span className="text-sm font-semibold">{biz.rating}</span> <span className="text-highlight-400 text-xs">★</span></td>
                        <td className="px-4 py-3"><Badge variant={biz.verified ? 'success' : 'warning'}>{biz.verified ? t.admin.verified : t.admin.pending}</Badge></td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            {!biz.verified && (
                              <>
                                <button onClick={() => toast(`${biz.name} approved`, 'success')} className="p-1.5 rounded-lg hover:bg-success-50 dark:hover:bg-success-950/30 text-success-600 transition-colors" aria-label="Approve"><Check size={14} /></button>
                                <button onClick={() => toast(`${biz.name} rejected`, 'error')} className="p-1.5 rounded-lg hover:bg-error-50 dark:hover:bg-error-950/30 text-error-600 transition-colors" aria-label="Reject"><X size={14} /></button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {tab === 'reviews' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.admin.moderation}</h2>
              <div className="space-y-3">
                {reviews.slice(0, 5).map(review => {
                  const biz = businesses.find(b => b.id === review.businessId);
                  return (
                    <Card key={review.id} className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-sm">{review.authorName} → {biz?.name}</p>
                          <StarRating rating={review.rating} size={12} />
                        </div>
                        <div className="flex gap-1">
                          <button onClick={() => toast('Review approved', 'success')} className="p-1.5 rounded-lg hover:bg-success-50 dark:hover:bg-success-950/30 text-success-600 transition-colors" aria-label="Approve"><Check size={16} /></button>
                          <button onClick={() => toast('Review rejected', 'error')} className="p-1.5 rounded-lg hover:bg-error-50 dark:hover:bg-error-950/30 text-error-600 transition-colors" aria-label="Reject"><X size={16} /></button>
                        </div>
                      </div>
                      <p className="text-sm text-muted">{review.text[locale]}</p>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'events' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.admin.events}</h2>
              <Card className="overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-base">
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">Event</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3 hidden sm:table-cell">Date</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">{t.admin.status}</th>
                      <th className="text-right text-xs font-semibold text-muted px-4 py-3">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map(evt => (
                      <tr key={evt.id} className="border-b border-base last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0"><ImagePlaceholder seed={evt.image} className="w-full h-full" rounded="rounded-lg" /></div>
                            <span className="font-medium text-sm truncate">{evt.title[locale]}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell text-sm text-muted">{evt.date}</td>
                        <td className="px-4 py-3"><Badge variant="success">Approved</Badge></td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => toast('Event removed', 'info')} className="p-1.5 rounded-lg hover:bg-error-50 dark:hover:bg-error-950/30 text-error-600 transition-colors" aria-label="Remove"><Trash2 size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {tab === 'ads' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.admin.ads}</h2>
              <Card className="overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-base">
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">Ad</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3 hidden sm:table-cell">Placement</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">{t.admin.status}</th>
                      <th className="text-right text-xs font-semibold text-muted px-4 py-3">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 'ad-1', title: 'List your business', placement: 'Homepage Banner', active: true },
                      { id: 'ad-2', title: 'Business Expo 2025', placement: 'Homepage Banner', active: true },
                      { id: 'ad-3', title: 'Advertise here', placement: 'Sidebar', active: true },
                      { id: 'ad-4', title: 'Premium membership', placement: 'Business Profile', active: true },
                    ].map(ad => (
                      <tr key={ad.id} className="border-b border-base last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors">
                        <td className="px-4 py-3 font-medium text-sm">{ad.title}</td>
                        <td className="px-4 py-3 hidden sm:table-cell text-sm text-muted">{ad.placement}</td>
                        <td className="px-4 py-3"><Badge variant={ad.active ? 'success' : 'neutral'}>{ad.active ? t.admin.active : 'Inactive'}</Badge></td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => toast('Ad deactivated', 'info')} className="p-1.5 rounded-lg hover:bg-ink-100 dark:hover:bg-ink-700 text-muted hover:text-brand-500 transition-colors" aria-label="Edit"><Edit2 size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}

          {tab === 'users' && (
            <div>
              <h2 className="text-xl font-bold font-display mb-4">{t.admin.users}</h2>
              <Card className="overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-base">
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3">{t.admin.user}</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3 hidden sm:table-cell">{t.admin.role}</th>
                      <th className="text-left text-xs font-semibold text-muted px-4 py-3 hidden sm:table-cell">Joined</th>
                      <th className="text-right text-xs font-semibold text-muted px-4 py-3">{t.admin.actions}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map(u => (
                      <tr key={u.id} className="border-b border-base last:border-0 hover:bg-ink-50 dark:hover:bg-ink-800/50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-xs shrink-0">{u.name.charAt(0)}</div>
                            <div>
                              <p className="font-medium text-sm">{u.name}</p>
                              <p className="text-xs text-muted">{u.phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell"><Badge variant="brand" className="capitalize">{u.role}</Badge></td>
                        <td className="px-4 py-3 hidden sm:table-cell text-sm text-muted">{u.joinedDate}</td>
                        <td className="px-4 py-3 text-right">
                          <button onClick={() => toast('User removed', 'error')} className="p-1.5 rounded-lg hover:bg-error-50 dark:hover:bg-error-950/30 text-error-600 transition-colors" aria-label="Remove"><Trash2 size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Category Modal */}
      <Modal open={catModalOpen} onClose={() => setCatModalOpen(false)} title={editingCat ? t.admin.editCategory : t.admin.addCategory}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold mb-1.5 block">{t.admin.name} (EN)</label>
            <input type="text" defaultValue={editingCat?.name.en || ''} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1.5 block">{t.admin.slug}</label>
            <input type="text" defaultValue={editingCat?.slug || ''} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1.5 block">{t.admin.icon}</label>
            <input type="text" defaultValue={editingCat?.icon || ''} placeholder="e.g. UtensilsCrossed" className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20" />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1.5 block">{t.admin.color}</label>
            <select defaultValue={editingCat?.color || 'brand'} className="w-full px-4 py-3 rounded-xl surface border border-base text-sm focus:outline-none focus:border-brand-500">
              <option value="brand">Brand (Blue)</option>
              <option value="accent">Accent (Teal)</option>
              <option value="highlight">Highlight (Amber)</option>
              <option value="success">Success (Green)</option>
              <option value="warning">Warning (Orange)</option>
              <option value="error">Error (Red)</option>
            </select>
          </div>
          <div className="flex gap-2 pt-2">
            <Button variant="primary" onClick={() => { toast(editingCat ? 'Category updated' : 'Category created', 'success'); setCatModalOpen(false); }}>{t.common.save}</Button>
            <Button variant="ghost" onClick={() => setCatModalOpen(false)}>{t.common.cancel}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
