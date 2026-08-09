// ===== Core Types =====

export type Locale = 'uz' | 'ru' | 'en';

export interface LocalizedString {
  uz: string;
  ru: string;
  en: string;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedString;
  icon: string; // lucide icon name
  color: string; // tailwind color key, e.g. 'brand'
  businessCount: number;
  featured?: boolean;
}

export interface BusinessHours {
  day: number; // 0=Sun ... 6=Sat
  open: string; // "09:00"
  close: string; // "21:00"
  closed?: boolean;
}

export interface Review {
  id: string;
  businessId: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  date: string;
  text: LocalizedString;
  helpful: number;
  ownerResponse?: {
    text: LocalizedString;
    date: string;
  };
}

export interface Business {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  description: LocalizedString;
  rating: number;
  reviewCount: number;
  verified: boolean;
  promoted: boolean;
  sponsored?: boolean;
  phone: string;
  website?: string;
  address: string;
  city: string;
  district?: string;
  lat: number;
  lng: number;
  hours: BusinessHours[];
  photos: string[];
  tags: string[];
  priceLevel?: 1 | 2 | 3;
  features: string[];
  reviewIds: string[];
}

export interface EventItem {
  id: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  type: 'conference' | 'workshop' | 'festival' | 'networking' | 'expo';
  date: string; // ISO
  endDate?: string;
  time: string;
  location: string;
  city: string;
  lat: number;
  lng: number;
  price: number; // 0 = free
  capacity: number;
  attendees: number;
  organizerBusinessId: string;
  image: string;
  tags: string[];
}

export interface AdItem {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  ctaText: LocalizedString;
  image: string;
  link: string;
  placement: 'homepage-banner' | 'sidebar' | 'business-profile';
  active: boolean;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  phone: string;
  role: 'customer' | 'business' | 'admin';
  avatar?: string;
  joinedDate: string;
  savedBusinessIds: string[];
}

export interface RatingDistribution {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

// ===== Mock Data =====

export const categories: Category[] = [
  { id: 'cat-1', slug: 'restaurants', name: { uz: 'Restoranlar', ru: 'Рестораны', en: 'Restaurants' }, icon: 'UtensilsCrossed', color: 'highlight', businessCount: 142, featured: true },
  { id: 'cat-2', slug: 'retail-shops', name: { uz: 'Do\'konlar', ru: 'Магазины', en: 'Retail Shops' }, icon: 'ShoppingBag', color: 'brand', businessCount: 287, featured: true },
  { id: 'cat-3', slug: 'health-medical', name: { uz: 'Sog\'liqni saqlash', ru: 'Здравоохранение', en: 'Health & Medical' }, icon: 'HeartPulse', color: 'error', businessCount: 94, featured: true },
  { id: 'cat-4', slug: 'auto-services', name: { uz: 'Avtoservis', ru: 'Автосервис', en: 'Auto Services' }, icon: 'Car', color: 'warning', businessCount: 76, featured: true },
  { id: 'cat-5', slug: 'beauty-spa', name: { uz: 'Go\'zallik va spa', ru: 'Красота и спа', en: 'Beauty & Spa' }, icon: 'Sparkles', color: 'accent', businessCount: 118, featured: true },
  { id: 'cat-6', slug: 'education', name: { uz: 'Ta\'lim', ru: 'Образование', en: 'Education' }, icon: 'GraduationCap', color: 'brand', businessCount: 63, featured: true },
  { id: 'cat-7', slug: 'construction', name: { uz: 'Qurilish', ru: 'Строительство', en: 'Construction' }, icon: 'HardHat', color: 'warning', businessCount: 89 },
  { id: 'cat-8', slug: 'electronics', name: { uz: 'Elektronika', ru: 'Электроника', en: 'Electronics' }, icon: 'Laptop', color: 'brand', businessCount: 52 },
  { id: 'cat-9', slug: 'real-estate', name: { uz: 'Ko\'chmas mulk', ru: 'Недвижимость', en: 'Real Estate' }, icon: 'Home', color: 'accent', businessCount: 71 },
  { id: 'cat-10', slug: 'legal-services', name: { uz: 'Huquqiy xizmatlar', ru: 'Юридические услуги', en: 'Legal Services' }, icon: 'Scale', color: 'brand', businessCount: 38 },
  { id: 'cat-11', slug: 'fitness-sports', name: { uz: 'Fitness va sport', ru: 'Фитнес и спорт', en: 'Fitness & Sports' }, icon: 'Dumbbell', color: 'success', businessCount: 45 },
  { id: 'cat-12', slug: 'home-services', name: { uz: 'Uy xizmatlari', ru: 'Домашние услуги', en: 'Home Services' }, icon: 'Wrench', color: 'highlight', businessCount: 67 },
  { id: 'cat-13', slug: 'finance-banking', name: { uz: 'Moliya va bank', ru: 'Финансы и банки', en: 'Finance & Banking' }, icon: 'Landmark', color: 'success', businessCount: 29 },
  { id: 'cat-14', slug: 'travel-tourism', name: { uz: 'Sayohat va turizm', ru: 'Путешествия и туризм', en: 'Travel & Tourism' }, icon: 'Plane', color: 'accent', businessCount: 41 },
  { id: 'cat-15', slug: 'agriculture', name: { uz: 'Qishloq xo\'jaligi', ru: 'Сельское хозяйство', en: 'Agriculture' }, icon: 'Wheat', color: 'success', businessCount: 33 },
  { id: 'cat-16', slug: 'media-arts', name: { uz: 'Media va san\'at', ru: 'Медиа и искусство', en: 'Media & Arts' }, icon: 'Palette', color: 'accent', businessCount: 24 },
];

// Helper for hours
const standardHours = (open = '09:00', close = '21:00'): BusinessHours[] => [
  { day: 0, closed: true },
  { day: 1, open, close },
  { day: 2, open, close },
  { day: 3, open, close },
  { day: 4, open, close },
  { day: 5, open, close },
  { day: 6, open: open, close: close === '21:00' ? '18:00' : close },
];

export const businesses: Business[] = [
  {
    id: 'biz-1', slug: 'andijan-grand-palace', name: 'Andijan Grand Palace', categoryId: 'cat-1',
    description: { uz: 'Andijonning eng yaxshi restorani — milliy va Yevropa oshxonasi.', ru: 'Лучший ресторан Андижана — национальная и европейская кухня.', en: 'Andijan\'s finest restaurant — national and European cuisine.' },
    rating: 4.8, reviewCount: 327, verified: true, promoted: true, sponsored: true,
    phone: '+998 90 123 45 67', website: 'https://grandpalalace.uz', address: 'Boburshoh ko\'chasi 45', city: 'Andijan', district: 'Markaziy',
    lat: 40.7821, lng: 72.3442, hours: standardHours('10:00', '23:00'),
    photos: ['restaurant-1', 'restaurant-2', 'restaurant-3', 'restaurant-4'],
    tags: ['national-food', 'family', 'events', 'parking'], priceLevel: 2,
    features: ['Wi-Fi', 'Parking', 'Card Payment', 'Reservations', 'Outdoor Seating'],
    reviewIds: ['rev-1', 'rev-2', 'rev-3'],
  },
  {
    id: 'biz-2', slug: 'techno-world-electronics', name: 'Techno World Electronics', categoryId: 'cat-8',
    description: { uz: 'Zamonaviy elektronika va gadjetlar do\'koni.', ru: 'Магазин современной электроники и гаджетов.', en: 'Modern electronics and gadgets store.' },
    rating: 4.6, reviewCount: 189, verified: true, promoted: true,
    phone: '+998 91 234 56 78', website: 'https://technoworld.uz', address: 'Navoiy ko\'chasi 12', city: 'Andijan', district: 'Yangi bozor',
    lat: 40.7650, lng: 72.3520, hours: standardHours('08:00', '20:00'),
    photos: ['electronics-1', 'electronics-2', 'electronics-3'],
    tags: ['electronics', 'gadgets', 'repair', 'warranty'], priceLevel: 2,
    features: ['Wi-Fi', 'Card Payment', 'Delivery', 'Warranty', 'Installation'],
    reviewIds: ['rev-4', 'rev-5'],
  },
  {
    id: 'biz-3', slug: 'wellness-medical-center', name: 'Wellness Medical Center', categoryId: 'cat-3',
    description: { uz: 'Zamonaviy tibbiyot markazi — barcha turdagi xizmatlar.', ru: 'Современный медицинский центр — все виды услуг.', en: 'Modern medical center — comprehensive healthcare services.' },
    rating: 4.9, reviewCount: 256, verified: true, promoted: false,
    phone: '+998 93 345 67 89', website: 'https://wellness.uz', address: 'Ataturk ko\'chasi 78', city: 'Andijan', district: 'Markaziy',
    lat: 40.7800, lng: 72.3300, hours: standardHours('08:00', '18:00'),
    photos: ['medical-1', 'medical-2', 'medical-3', 'medical-4'],
    tags: ['healthcare', 'dental', 'checkup', 'emergency'], priceLevel: 3,
    features: ['Card Payment', 'Appointment', 'Emergency', 'Pharmacy', 'Lab'],
    reviewIds: ['rev-6', 'rev-7'],
  },
  {
    id: 'biz-4', slug: 'golden-hands-beauty-salon', name: 'Golden Hands Beauty Salon', categoryId: 'cat-5',
    description: { uz: 'Go\'zallik saloni — soch tarz, manikur, kosmetologiya.', ru: 'Салон красоты — стрижка, маникюр, косметология.', en: 'Beauty salon — hair, manicure, cosmetology.' },
    rating: 4.7, reviewCount: 143, verified: true, promoted: true,
    phone: '+998 94 456 78 90', website: 'https://goldenhands.uz', address: 'Uzbekiston shoh ko\'chasi 23', city: 'Andijan', district: 'Bog\'ishamol',
    lat: 40.7700, lng: 72.3400, hours: standardHours('09:00', '19:00'),
    photos: ['beauty-1', 'beauty-2', 'beauty-3'],
    tags: ['beauty', 'hair', 'nails', 'skincare'], priceLevel: 2,
    features: ['Wi-Fi', 'Card Payment', 'Appointment', 'Online Booking'],
    reviewIds: ['rev-8'],
  },
  {
    id: 'biz-5', slug: 'speedy-auto-service', name: 'Speedy Auto Service', categoryId: 'cat-4',
    description: { uz: 'Avtoservis — dvigatel, tormoz, elektrika ta\'mirlash.', ru: 'Автосервис — двигатель, тормоза, электрика.', en: 'Auto service — engine, brakes, electrical repair.' },
    rating: 4.5, reviewCount: 98, verified: true, promoted: false,
    phone: '+998 95 567 89 01', address: 'Farg\'ona yo\'li 134', city: 'Andijan', district: 'Sanoat zonasi',
    lat: 40.7600, lng: 72.3700, hours: standardHours('08:00', '18:00'),
    photos: ['auto-1', 'auto-2'],
    tags: ['auto-repair', 'tires', 'diagnostics', 'oil-change'], priceLevel: 1,
    features: ['Card Payment', 'Warranty', 'Towing', 'Express Service'],
    reviewIds: ['rev-9'],
  },
  {
    id: 'biz-6', slug: 'smart-kids-academy', name: 'Smart Kids Academy', categoryId: 'cat-6',
    description: { uz: 'Bolalar uchun zamonaviy ta\'lim markazi.', ru: 'Современный образовательный центр для детей.', en: 'Modern education center for children.' },
    rating: 4.9, reviewCount: 176, verified: true, promoted: false,
    phone: '+998 97 678 90 12', website: 'https://smartkids.uz', address: 'Mustaqillik ko\'chasi 56', city: 'Andijan', district: 'Markaziy',
    lat: 40.7750, lng: 72.3450, hours: standardHours('08:00', '18:00'),
    photos: ['education-1', 'education-2', 'education-3'],
    tags: ['education', 'kids', 'tutoring', 'languages'], priceLevel: 2,
    features: ['Wi-Fi', 'Card Payment', 'Online Classes', 'Cafeteria'],
    reviewIds: ['rev-10'],
  },
  {
    id: 'biz-7', slug: 'metro-fashion-store', name: 'Metro Fashion Store', categoryId: 'cat-2',
    description: { uz: 'Zamonaviy kiyim-kechak va aksessuarlar do\'koni.', ru: 'Магазин современной одежды и аксессуаров.', en: 'Modern clothing and accessories store.' },
    rating: 4.4, reviewCount: 112, verified: true, promoted: false,
    phone: '+998 99 789 01 23', address: 'Bog\'i Erdam 3', city: 'Andijan', district: 'Markaziy',
    lat: 40.7830, lng: 72.3360, hours: standardHours('10:00', '20:00'),
    photos: ['fashion-1', 'fashion-2'],
    tags: ['clothing', 'fashion', 'accessories', 'shoes'], priceLevel: 2,
    features: ['Card Payment', 'Delivery', 'Online Store', 'Returns'],
    reviewIds: [],
  },
  {
    id: 'biz-8', slug: 'pro-build-construction', name: 'ProBuild Construction', categoryId: 'cat-7',
    description: { uz: 'Qurilish va ta\'mirlash xizmatlari.', ru: 'Строительные и ремонтные услуги.', en: 'Construction and renovation services.' },
    rating: 4.6, reviewCount: 87, verified: true, promoted: false,
    phone: '+998 90 890 23 45', address: 'Sanoat zonasi 15', city: 'Andijan',
    lat: 40.7550, lng: 72.3800, hours: standardHours('07:00', '17:00'),
    photos: ['construction-1', 'construction-2'],
    tags: ['construction', 'renovation', 'design', 'materials'], priceLevel: 3,
    features: ['Card Payment', 'Warranty', 'Free Estimate', 'Insurance'],
    reviewIds: [],
  },
  {
    id: 'biz-9', slug: 'city-fitness-club', name: 'City Fitness Club', categoryId: 'cat-11',
    description: { uz: 'Zamonaviy fitness klubi — trenajyorlar, guruh mashg\'arlari.', ru: 'Современный фитнес-клуб — тренажёры, групповые занятия.', en: 'Modern fitness club — equipment, group classes.' },
    rating: 4.7, reviewCount: 234, verified: true, promoted: true,
    phone: '+998 91 901 34 56', website: 'https://cityfitness.uz', address: 'Istikbol ko\'chasi 89', city: 'Andijan', district: 'Bog\'ishamol',
    lat: 40.7720, lng: 72.3420, hours: standardHours('06:00', '23:00'),
    photos: ['fitness-1', 'fitness-2', 'fitness-3'],
    tags: ['fitness', 'gym', 'yoga', 'personal-training'], priceLevel: 2,
    features: ['Wi-Fi', 'Card Payment', 'Parking', 'Showers', 'Sauna'],
    reviewIds: [],
  },
  {
    id: 'biz-10', slug: 'andijan-real-estate-group', name: 'Andijan Real Estate Group', categoryId: 'cat-9',
    description: { uz: 'Ko\'chmas mulk sotib olish va sotish.', ru: 'Покупка и продажа недвижимости.', en: 'Real estate buying and selling.' },
    rating: 4.5, reviewCount: 67, verified: true, promoted: false,
    phone: '+998 93 012 45 67', website: 'https://areg.uz', address: 'Amir Temur 34', city: 'Andijan',
    lat: 40.7780, lng: 72.3380, hours: standardHours('09:00', '18:00'),
    photos: ['realestate-1', 'realestate-2'],
    tags: ['real-estate', 'apartments', 'rent', 'sale'], priceLevel: 3,
    features: ['Card Payment', 'Legal Support', 'Free Consultation'],
    reviewIds: [],
  },
  {
    id: 'biz-11', slug: 'legal-partners-uz', name: 'Legal Partners UZ', categoryId: 'cat-10',
    description: { uz: 'Huquqiy maslahat va vakolatxon xizmatlari.', ru: 'Юридические консультации и представительство.', en: 'Legal consultation and representation.' },
    rating: 4.8, reviewCount: 54, verified: true, promoted: false,
    phone: '+998 94 123 56 78', address: 'Hakikat ko\'chasi 7', city: 'Andijan',
    lat: 40.7760, lng: 72.3340, hours: standardHours('09:00', '18:00'),
    photos: ['legal-1'],
    tags: ['legal', 'consulting', 'contracts', 'court'], priceLevel: 3,
    features: ['Card Payment', 'Online Consultation', 'Confidentiality'],
    reviewIds: [],
  },
  {
    id: 'biz-12', slug: 'home-care-services', name: 'HomeCare Services', categoryId: 'cat-12',
    description: { uz: 'Uy uchun professional xizmatlar — santexnika, elektrik.', ru: 'Профессиональные услуги для дома — сантехника, электрика.', en: 'Professional home services — plumbing, electrical.' },
    rating: 4.3, reviewCount: 45, verified: false, promoted: false,
    phone: '+998 95 234 67 89', address: 'Yangi mahalla 18', city: 'Andijan',
    lat: 40.7680, lng: 72.3500, hours: standardHours('08:00', '20:00'),
    photos: ['homeservice-1'],
    tags: ['plumbing', 'electrical', 'repair', 'cleaning'], priceLevel: 1,
    features: ['Card Payment', 'Emergency', 'Warranty', 'Same-Day'],
    reviewIds: [],
  },
];

export const reviews: Review[] = [
  {
    id: 'rev-1', businessId: 'biz-1', authorName: 'Jasur Karimov', rating: 5, date: '2025-07-15',
    text: { uz: 'Ajoyib restoran! Ovqat juda mazali, xizmat zo\'r.', ru: 'Отличный ресторан! Еда очень вкусная, обслуживание супер.', en: 'Excellent restaurant! The food is delicious, service is great.' },
    helpful: 24,
    ownerResponse: { text: { uz: 'Rahmat! Yana keling!', ru: 'Спасибо! Приходите ещё!', en: 'Thank you! Come again!' }, date: '2025-07-16' },
  },
  {
    id: 'rev-2', businessId: 'biz-1', authorName: 'Dilnoza Yusupova', rating: 5, date: '2025-07-10',
    text: { uz: 'Tug\'ilgan kunimizni shu yerda nishonladik. Hamma narsa zo\'r bo\'ldi!', ru: 'Отмечали день рождения здесь. Всё было великолепно!', en: 'Celebrated our birthday here. Everything was wonderful!' },
    helpful: 18,
  },
  {
    id: 'rev-3', businessId: 'biz-1', authorName: 'Akmal Rahimov', rating: 4, date: '2025-06-28',
    text: { uz: 'Yaxshi joy, lekin biroz qimmat.', ru: 'Хорошее место, но немного дорого.', en: 'Good place, but a bit pricey.' },
    helpful: 7,
  },
  {
    id: 'rev-4', businessId: 'biz-2', authorName: 'Sherzod Toshmatov', rating: 5, date: '2025-07-20',
    text: { uz: 'Telefonimni shu yerdan oldim. Narxlar arzon, sifat zo\'r.', ru: 'Купил телефон здесь. Цены доступные, качество отличное.', en: 'Bought my phone here. Great prices, excellent quality.' },
    helpful: 12,
  },
  {
    id: 'rev-5', businessId: 'biz-2', authorName: 'Nigora Saidova', rating: 4, date: '2025-07-05',
    text: { uz: 'Televizor sotib oldim. Yaxshi xizmat ko\'rsatishdi.', ru: 'Купила телевизор. Хорошее обслуживание.', en: 'Bought a TV. Good service.' },
    helpful: 5,
  },
  {
    id: 'rev-6', businessId: 'biz-3', authorName: 'Bekzod Aliyev', rating: 5, date: '2025-07-22',
    text: { uz: 'Eng yaxshi shifoxona! Shifokorlar juda professional.', ru: 'Лучшая клиника! Врачи очень профессиональные.', en: 'Best clinic! Doctors are very professional.' },
    helpful: 31,
  },
  {
    id: 'rev-7', businessId: 'biz-3', authorName: 'Madina Yusupova', rating: 5, date: '2025-07-01',
    text: { uz: 'Tekshiruvdan o\'tdim. Hammasi tez va sifatli.', ru: 'Прошла обследование. Всё быстро и качественно.', en: 'Had a checkup. Everything was fast and quality.' },
    helpful: 15,
  },
  {
    id: 'rev-8', businessId: 'biz-4', authorName: 'Lola Ergasheva', rating: 5, date: '2025-07-18',
    text: { uz: 'Eng zo\'r go\'zallik saloni! Soch kesish ajoyib bo\'ldi.', ru: 'Лучший салон красоты! Стрижка великолепная.', en: 'Best beauty salon! Haircut was amazing.' },
    helpful: 9,
  },
  {
    id: 'rev-9', businessId: 'biz-5', authorName: 'Rustam Nazarov', rating: 4, date: '2025-07-12',
    text: { uz: 'Mashinamni ta\'mirlashdi. Tez va arzon.', ru: 'Починили мою машину. Быстро и недорого.', en: 'Fixed my car. Fast and affordable.' },
    helpful: 6,
  },
  {
    id: 'rev-10', businessId: 'biz-6', authorName: 'Kamola Tursunova', rating: 5, date: '2025-07-25',
    text: { uz: 'Bolam shu yerga boradi. Juda yaxshi o\'qituvchilar.', ru: 'Мой ребёнок ходит сюда. Очень хорошие учителя.', en: 'My child goes here. Very good teachers.' },
    helpful: 22,
  },
];

export const events: EventItem[] = [
  {
    id: 'evt-1', slug: 'andijan-business-expo-2025', title: { uz: 'Andijon Biznes Ekspo 2025', ru: 'Андижанская Бизнес-Экспо 2025', en: 'Andijan Business Expo 2025' },
    description: { uz: 'Andijon viloyatidagi eng yirik biznes ko\'rgazmasi. 200+ kompaniya ishtirok etadi.', ru: 'Крупнейшая бизнес-выставка Андижанской области. 200+ компаний участвуют.', en: 'The largest business exhibition in Andijan region. 200+ companies participating.' },
    type: 'expo', date: '2025-09-15', endDate: '2025-09-17', time: '10:00', location: 'Andijan Expo Center', city: 'Andijan',
    lat: 40.7820, lng: 72.3440, price: 50000, capacity: 2000, attendees: 1340, organizerBusinessId: 'biz-1',
    image: 'expo-event', tags: ['business', 'networking', 'expo'],
  },
  {
    id: 'evt-2', slug: 'startup-pitch-night', title: { uz: 'Startup Pitch Night', ru: 'Стартап Питч Ночь', en: 'Startup Pitch Night' },
    description: { uz: 'Andijonlik startuplar uchun pitch kechasi. Investorlar bilan uchrashuv.', ru: 'Вечер питчей для андижанских стартапов. Встреча с инвесторами.', en: 'Pitch night for Andijan startups. Meet with investors.' },
    type: 'networking', date: '2025-08-20', time: '18:00', location: 'Innovation Hub Andijan', city: 'Andijan',
    lat: 40.7700, lng: 72.3400, price: 0, capacity: 150, attendees: 87, organizerBusinessId: 'biz-2',
    image: 'startup-event', tags: ['startup', 'investors', 'networking'],
  },
  {
    id: 'evt-3', slug: 'national-cuisine-festival', title: { uz: 'Milliy Oshxona Festivali', ru: 'Фестиваль Национальной Кухни', en: 'National Cuisine Festival' },
    description: { uz: 'O\'zbek milliy taomlari festivali. 50+ restoran ishtirok etadi.', ru: 'Фестиваль узбекской национальной кухни. 50+ ресторанов участвуют.', en: 'Uzbek national cuisine festival. 50+ restaurants participating.' },
    type: 'festival', date: '2025-09-01', endDate: '2025-09-03', time: '11:00', location: 'Central Park', city: 'Andijan',
    lat: 40.7750, lng: 72.3450, price: 25000, capacity: 5000, attendees: 3200, organizerBusinessId: 'biz-1',
    image: 'food-festival', tags: ['food', 'festival', 'culture'],
  },
  {
    id: 'evt-4', slug: 'digital-marketing-workshop', title: { uz: 'Raqamli Marketing Seminar', ru: 'Семинар по Цифровому Маркетингу', en: 'Digital Marketing Workshop' },
    description: { uz: 'Biznes egalari uchun raqamli marketing bo\'yicha amaliy seminar.', ru: 'Практический семинар по цифровому маркетингу для владельцев бизнеса.', en: 'Practical digital marketing workshop for business owners.' },
    type: 'workshop', date: '2025-08-25', time: '14:00', location: 'Smart Kids Academy', city: 'Andijan',
    lat: 40.7750, lng: 72.3450, price: 100000, capacity: 80, attendees: 52, organizerBusinessId: 'biz-6',
    image: 'workshop-event', tags: ['marketing', 'business', 'education'],
  },
  {
    id: 'evt-5', slug: 'andijan-tech-conference', title: { uz: 'Andijon Texnologiya Konferensiyasi', ru: 'Андижанская Технологическая Конференция', en: 'Andijan Tech Conference' },
    description: { uz: 'IT sohasidagi eng so\'nggi trendlar va innovatsiyalar.', ru: 'Последние тренды и инновации в сфере IT.', en: 'Latest trends and innovations in the IT sector.' },
    type: 'conference', date: '2025-10-10', time: '09:00', location: 'Andijan University', city: 'Andijan',
    lat: 40.7800, lng: 72.3300, price: 75000, capacity: 500, attendees: 280, organizerBusinessId: 'biz-2',
    image: 'tech-conference', tags: ['tech', 'IT', 'conference'],
  },
  {
    id: 'evt-6', slug: 'health-wellness-fair', title: { uz: 'Sog\'liq va Salomatlik Yarmarkasi', ru: 'Ярмарка Здоровья и Благополучия', en: 'Health & Wellness Fair' },
    description: { uz: 'Sog\'lom turmush tarzi bo\'yicha yarmarka. Bepul tekshiruv.', ru: 'Ярмарка здорового образа жизни. Бесплатные проверки.', en: 'Healthy lifestyle fair. Free checkups.' },
    type: 'festival', date: '2025-08-30', time: '10:00', location: 'Wellness Medical Center', city: 'Andijan',
    lat: 40.7800, lng: 72.3300, price: 0, capacity: 1000, attendees: 450, organizerBusinessId: 'biz-3',
    image: 'health-fair', tags: ['health', 'wellness', 'free'],
  },
];

export const ads: AdItem[] = [
  {
    id: 'ad-1',
    title: { uz: 'Biznesingizni ro\'yxatga qo\'shing', ru: 'Добавьте свой бизнес', en: 'List your business' },
    subtitle: { uz: '30 kun bepul — minglab mijozlarga yeting', ru: '30 дней бесплатно — достигните тысяч клиентов', en: '30 days free — reach thousands of customers' },
    ctaText: { uz: 'Boshlash', ru: 'Начать', en: 'Get started' },
    image: 'ad-business-listing', link: '/signup',
    placement: 'homepage-banner', active: true,
  },
  {
    id: 'ad-2',
    title: { uz: 'Andijon Biznes Ekspo 2025', ru: 'Андижанская Бизнес-Экспо 2025', en: 'Andijan Business Expo 2025' },
    subtitle: { uz: 'Sentyabr 15-17 — ro\'yxatdan o\'ting', ru: '15-17 сентября — зарегистрируйтесь', en: 'September 15-17 — register now' },
    ctaText: { uz: 'Ro\'yxatdan o\'tish', ru: 'Зарегистрироваться', en: 'Register' },
    image: 'ad-expo', link: '/events/andijan-business-expo-2025',
    placement: 'homepage-banner', active: true,
  },
  {
    id: 'ad-3',
    title: { uz: 'Reklama shu yerda', ru: 'Реклама здесь', en: 'Advertise here' },
    subtitle: { uz: 'Smart Asaka\'da reklama bering', ru: 'Разместите рекламу на Smart Asaka', en: 'Place your ad on Smart Asaka' },
    ctaText: { uz: 'Batafsil', ru: 'Подробнее', en: 'Learn more' },
    image: 'ad-sidebar', link: '/contact',
    placement: 'sidebar', active: true,
  },
  {
    id: 'ad-4',
    title: { uz: 'Premium a\'zolik', ru: 'Премиум подписка', en: 'Premium membership' },
    subtitle: { uz: 'Ko\'proq imkoniyatlar uchun', ru: 'Больше возможностей', en: 'More features for your business' },
    ctaText: { uz: 'Ko\'rish', ru: 'Посмотреть', en: 'View' },
    image: 'ad-premium', link: '/signup',
    placement: 'business-profile', active: true,
  },
];

export const mockUsers: User[] = [
  {
    id: 'usr-1', name: 'Aziz Toshmatov', email: 'aziz@example.com', phone: '+998 90 111 22 33',
    role: 'customer', joinedDate: '2024-03-15', savedBusinessIds: ['biz-1', 'biz-3', 'biz-9'],
  },
  {
    id: 'usr-2', name: 'Gulnora Karimova', email: 'gulnora@business.uz', phone: '+998 91 222 33 44',
    role: 'business', joinedDate: '2023-11-20', savedBusinessIds: [],
  },
];

// ===== Helper Functions =====

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(c => c.slug === slug);
}

export function getBusinessBySlug(slug: string): Business | undefined {
  return businesses.find(b => b.slug === slug);
}

export function getBusinessesByCategory(categoryId: string): Business[] {
  return businesses.filter(b => b.categoryId === categoryId);
}

export function getEventBySlug(slug: string): EventItem | undefined {
  return events.find(e => e.slug === slug);
}

export function getReviewsByBusiness(businessId: string): Review[] {
  return reviews.filter(r => r.businessId === businessId);
}

export function getBusinessById(id: string): Business | undefined {
  return businesses.find(b => b.id === id);
}

export function getRatingDistribution(businessId: string): RatingDistribution {
  const bizReviews = getReviewsByBusiness(businessId);
  const dist: RatingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  bizReviews.forEach(r => { dist[r.rating as keyof RatingDistribution]++; });
  return dist;
}

export function isBusinessOpenNow(hours: BusinessHours[]): boolean {
  const now = new Date();
  const day = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const todayHours = hours.find(h => h.day === day);
  if (!todayHours || todayHours.closed) return false;
  const [openH, openM] = todayHours.open.split(':').map(Number);
  const [closeH, closeM] = todayHours.close.split(':').map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;
  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}

export const dayNames: LocalizedString[] = [
  { uz: 'Yakshanba', ru: 'Воскресенье', en: 'Sunday' },
  { uz: 'Dushanba', ru: 'Понедельник', en: 'Monday' },
  { uz: 'Seshanba', ru: 'Вторник', en: 'Tuesday' },
  { uz: 'Chorshanba', ru: 'Среда', en: 'Wednesday' },
  { uz: 'Payshanba', ru: 'Четверг', en: 'Thursday' },
  { uz: 'Juma', ru: 'Пятница', en: 'Friday' },
  { uz: 'Shanba', ru: 'Суббота', en: 'Saturday' },
];

export const cities: string[] = ['Andijan', 'Tashkent', 'Samarkand', 'Bukhara', 'Namangan', 'Fergana', 'Karshi', 'Nukus'];
