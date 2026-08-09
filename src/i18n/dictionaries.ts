import type { Locale } from '@/data/mockData';

export interface Dict {
  nav: {
    businesses: string;
    categories: string;
    events: string;
    about: string;
    contact: string;
    signIn: string;
    signUp: string;
    dashboard: string;
    favorites: string;
  };
  search: {
    placeholder: string;
    button: string;
    filters: string;
    sort: string;
    clearAll: string;
    category: string;
    rating: string;
    location: string;
    openNow: string;
    allCategories: string;
    allLocations: string;
    sortBy: string;
    relevance: string;
    ratingDesc: string;
    nameAsc: string;
    reviews: string;
    results: string;
    noResults: string;
    noResultsDesc: string;
    activeFilters: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    searchPlaceholder: string;
    statsBusinesses: string;
    statsCategories: string;
    statsReviews: string;
    statsCities: string;
    browseCategories: string;
    browseCategoriesDesc: string;
    featuredBusinesses: string;
    featuredBusinessesDesc: string;
    upcomingEvents: string;
    upcomingEventsDesc: string;
    listYourBusiness: string;
    listYourBusinessDesc: string;
    listCta: string;
    viewAll: string;
    promoted: string;
    sponsored: string;
    verified: string;
  };
  business: {
    call: string;
    directions: string;
    website: string;
    save: string;
    share: string;
    saved: string;
    openNow: string;
    closedNow: string;
    hours: string;
    reviews: string;
    writeReview: string;
    rating: string;
    basedOn: string;
    reviews2: string;
    helpful: string;
    ownerResponse: string;
    contact: string;
    features: string;
    photos: string;
    about: string;
    gallery: string;
    location: string;
    overview: string;
  };
  events: {
    title: string;
    subtitle: string;
    type: string;
    date: string;
    location: string;
    allTypes: string;
    allDates: string;
    free: string;
    attending: string;
    rsvp: string;
    rsvped: string;
    share: string;
    organizer: string;
    description: string;
    details: string;
    capacity: string;
    attendees: string;
    upcoming: string;
    past: string;
    noEvents: string;
    noEventsDesc: string;
  };
  auth: {
    signUp: string;
    signIn: string;
    fullName: string;
    phone: string;
    email: string;
    emailOptional: string;
    password: string;
    confirmPassword: string;
    terms: string;
    termsAgree: string;
    createAccount: string;
    haveAccount: string;
    noAccount: string;
    forgotPassword: string;
    role: string;
    roleCustomer: string;
    roleCustomerDesc: string;
    roleBusiness: string;
    roleBusinessDesc: string;
    roleAdmin: string;
    roleAdminDesc: string;
    showPassword: string;
    hidePassword: string;
    welcome: string;
    welcomeBack: string;
    signInSubtitle: string;
    signUpSubtitle: string;
  };
  user: {
    profile: string;
    savedBusinesses: string;
    myReviews: string;
    settings: string;
    accountSettings: string;
    name: string;
    phone: string;
    email: string;
    language: string;
    theme: string;
    light: string;
    dark: string;
    save: string;
    logout: string;
    noSaved: string;
    noSavedDesc: string;
    noReviews: string;
    noReviewsDesc: string;
    memberSince: string;
    joined: string;
  };
  dashboard: {
    overview: string;
    profile: string;
    photos: string;
    hours: string;
    reviews: string;
    events: string;
    ads: string;
    analytics: string;
    totalViews: string;
    totalReviews: string;
    avgRating: string;
    totalSaves: string;
    editProfile: string;
    businessName: string;
    description: string;
    phone: string;
    address: string;
    website: string;
    save: string;
    managePhotos: string;
    uploadPhoto: string;
    manageHours: string;
    replyToReview: string;
    createEvent: string;
    manageEvents: string;
    createAd: string;
    adPerformance: string;
    views: string;
    clicks: string;
    ctr: string;
    impressions: string;
    weeklyViews: string;
    ratingTrend: string;
    reviewDistribution: string;
  };
  admin: {
    overview: string;
    categories: string;
    businesses: string;
    reviews: string;
    events: string;
    ads: string;
    users: string;
    totalBusinesses: string;
    totalUsers: string;
    pendingVerifications: string;
    pendingReviews: string;
    manageCategories: string;
    addCategory: string;
    editCategory: string;
    name: string;
    slug: string;
    icon: string;
    color: string;
    active: string;
    actions: string;
    activate: string;
    deactivate: string;
    verify: string;
    reject: string;
    approve: string;
    pending: string;
    verified: string;
    unverified: string;
    user: string;
    role: string;
    status: string;
    moderation: string;
    reorder: string;
  };
  common: {
    loading: string;
    error: string;
    retry: string;
    cancel: string;
    confirm: string;
    delete: string;
    edit: string;
    add: string;
    save: string;
    close: string;
    back: string;
    next: string;
    previous: string;
    of: string;
    page: string;
    notFound: string;
    notFoundDesc: string;
    goHome: string;
    networkError: string;
    networkErrorDesc: string;
    search: string;
    filter: string;
    sort: string;
    clear: string;
    all: string;
    yes: string;
    no: string;
    from: string;
    to: string;
    free: string;
    paid: string;
    today: string;
    tomorrow: string;
    thisWeek: string;
    thisMonth: string;
  };
  footer: {
    about: string;
    aboutDesc: string;
    quickLinks: string;
    forBusiness: string;
    support: string;
    rights: string;
    privacy: string;
    terms: string;
    cookies: string;
    newsletter: string;
    newsletterDesc: string;
    subscribe: string;
    emailPlaceholder: string;
  };
}

export const dictionaries: Record<Locale, Dict> = {
  uz: {
    nav: {
      businesses: 'Bizneslar', categories: 'Kategoriyalar', events: 'Tadbirlar', about: 'Biz haqimizda', contact: 'Bog\'lanish',
      signIn: 'Kirish', signUp: 'Ro\'yxatdan o\'tish', dashboard: 'Boshqaruv paneli', favorites: 'Sevimlilar',
    },
    search: {
      placeholder: 'Biznes, kategoriya yoki xizmat qidiring...',
      button: 'Qidirish', filters: 'Filtrlar', sort: 'Saralash', clearAll: 'Filtrlarni tozalash',
      category: 'Kategoriya', rating: 'Reyting', location: 'Joylashuv', openNow: 'Hozir ochiq',
      allCategories: 'Barcha kategoriyalar', allLocations: 'Barcha shaharlar',
      sortBy: 'Saralash', relevance: 'Muvofiqlik', ratingDesc: 'Reyting bo\'yicha', nameAsc: 'Nomi bo\'yicha', reviews: 'Sharhlar',
      results: 'natija', noResults: 'Natija topilmadi', noResultsDesc: 'Filtrlarni o\'zgartirib qayta urinib ko\'ring.',
      activeFilters: 'Faol filtrlar',
    },
    home: {
      heroTitle: 'O\'zbekiston bizneslarini kashf eting',
      heroSubtitle: 'Andijondan boshlab butun mamlakat bo\'ylab — ishonchli bizneslar, tadbirlar va xizmatlar bir joyda.',
      searchPlaceholder: 'Biznes yoki xizmat qidiring...',
      statsBusinesses: 'Bizneslar', statsCategories: 'Kategoriyalar', statsReviews: 'Sharhlar', statsCities: 'Shaharlar',
      browseCategories: 'Kategoriyalarni ko\'ring', browseCategoriesDesc: 'Sizga kerakli xizmatni toping',
      featuredBusinesses: 'Tavsiya etilgan bizneslar', featuredBusinessesDesc: 'Eng yaxshi baholangan bizneslar',
      upcomingEvents: 'Yaqinlashayotgan tadbirlar', upcomingEventsDesc: 'Bo\'lib o\'tadigan tadbirlar',
      listYourBusiness: 'Biznesingizni ro\'yxatga qo\'shing', listYourBusinessDesc: 'Minglab mijozlarga yeting va biznesingizni o\'stiring.',
      listCta: 'Bepul boshlash', viewAll: 'Barchasini ko\'rish',
      promoted: 'Reklama', sponsored: 'Homiylik', verified: 'Tasdiqlangan',
    },
    business: {
      call: 'Qo\'ng\'iroq', directions: 'Yo\'l ko\'rsatish', website: 'Veb-sayt', save: 'Saqlash', share: 'Ulashish', saved: 'Saqlangan',
      openNow: 'Hozir ochiq', closedNow: 'Yopiq', hours: 'Ish vaqti', reviews: 'Sharhlar',
      writeReview: 'Sharh yozish', rating: 'Reyting', basedOn: 'asosida', reviews2: 'sharh',
      helpful: 'Foydali', ownerResponse: 'Javob', contact: 'Aloqa', features: 'Imkoniyatlar', photos: 'Fotolar', about: 'Biznes haqida',
      gallery: 'Galeriya', location: 'Joylashuv', overview: 'Umumiy',
    },
    events: {
      title: 'Tadbirlar', subtitle: 'Andijon va butun O\'zbekiston bo\'ylab tadbirlarni kashf eting',
      type: 'Turi', date: 'Sana', location: 'Joylashuv', allTypes: 'Barcha turlari', allDates: 'Barcha sanalar',
      free: 'Bepul', attending: 'Ishtirokchilar', rsvp: 'Ro\'yxatdan o\'tish', rsvped: 'Ro\'yxatdan o\'tdingiz',
      share: 'Ulashish', organizer: 'Tashkilotchi', description: 'Tavsif', details: 'Tafsilotlar',
      capacity: 'Sig\'im', attendees: 'Ishtirokchilar', upcoming: 'Yaqqinlashayotgan', past: 'O\'tgan',
      noEvents: 'Tadbirlar topilmadi', noEventsDesc: 'Filtrlarni o\'zgartirib qayta urinib ko\'ring.',
    },
    auth: {
      signUp: 'Ro\'yxatdan o\'tish', signIn: 'Tizimga kirish', fullName: 'To\'liq ism', phone: 'Telefon', email: 'Email',
      emailOptional: 'Email (ixtiyoriy)', password: 'Parol', confirmPassword: 'Parolni tasdiqlang',
      terms: 'Shartlar', termsAgree: 'Men foydalanish shartlari va maxfiylik siyosatiga roziman',
      createAccount: 'Hisob yaratish', haveAccount: 'Hisobingiz bormi?', noAccount: 'Hisobingiz yo\'qmi?',
      forgotPassword: 'Parolni unutdingizmi?', role: 'Rolni tanlang',
      roleCustomer: 'Mijoz', roleCustomerDesc: 'Bizneslarni qidiring, saqlang va sharh yozing',
      roleBusiness: 'Biznes egasi', roleBusinessDesc: 'Biznesingizni boshqaring va o\'stiring',
      roleAdmin: 'Administrator', roleAdminDesc: 'Platformani boshqaring',
      showPassword: 'Parolni ko\'rsatish', hidePassword: 'Parolni yashirish',
      welcome: 'Xush kelibsiz', welcomeBack: 'Xush kelibsiz', signInSubtitle: 'Hisobingizga kiring',
      signUpSubtitle: 'Smart Asaka\'ga qo\'shiling',
    },
    user: {
      profile: 'Profil', savedBusinesses: 'Saqlangan bizneslar', myReviews: 'Mening sharhlarim', settings: 'Sozlamalar',
      accountSettings: 'Hisob sozlamalari', name: 'Ism', phone: 'Telefon', email: 'Email',
      language: 'Til', theme: 'Mavzu', light: 'Yorug\'', dark: 'Qorong\'i',
      save: 'Saqlash', logout: 'Chiqish', noSaved: 'Saqlangan bizneslar yo\'q', noSavedDesc: 'Bizneslarni saqlash uchun yurak belgisini bosing.',
      noReviews: 'Sharhlar yo\'q', noReviewsDesc: 'Bizneslarga sharh yozishni boshlang.',
      memberSince: 'A\'zo dan beri', joined: 'Qo\'shilgan',
    },
    dashboard: {
      overview: 'Umumiy', profile: 'Profil', photos: 'Fotolar', hours: 'Ish vaqti', reviews: 'Sharhlar',
      events: 'Tadbirlar', ads: 'Reklamalar', analytics: 'Tahlil',
      totalViews: 'Jami ko\'rishlar', totalReviews: 'Jami sharhlar', avgRating: 'O\'rtacha reyting', totalSaves: 'Jami saqlashlar',
      editProfile: 'Profilni tahrirlash', businessName: 'Biznes nomi', description: 'Tavsif', phone: 'Telefon', address: 'Manzil', website: 'Veb-sayt', save: 'Saqlash',
      managePhotos: 'Fotolarni boshqarish', uploadPhoto: 'Foto yuklash',
      manageHours: 'Ish vaqtini boshqarish', replyToReview: 'Javob yozish',
      createEvent: 'Tadbir yaratish', manageEvents: 'Tadbirlarni boshqarish',
      createAd: 'Reklama yaratish', adPerformance: 'Reklama samaradorligi',
      views: 'Ko\'rishlar', clicks: 'Bosishlar', ctr: 'CTR', impressions: 'Ko\'rsatishlar',
      weeklyViews: 'Haftalik ko\'rishlar', ratingTrend: 'Reyting trendi', reviewDistribution: 'Sharhlar taqsimoti',
    },
    admin: {
      overview: 'Umumiy', categories: 'Kategoriyalar', businesses: 'Bizneslar', reviews: 'Sharhlar', events: 'Tadbirlar', ads: 'Reklamalar', users: 'Foydalanuvchilar',
      totalBusinesses: 'Jami bizneslar', totalUsers: 'Jami foydalanuvchilar', pendingVerifications: 'Tasdiqlash kutmoqda', pendingReviews: 'Moderatsiya kutmoqda',
      manageCategories: 'Kategoriyalarni boshqarish', addCategory: 'Kategoriya qo\'shish', editCategory: 'Kategoriyani tahrirlash',
      name: 'Nomi', slug: 'Slug', icon: 'Belgi', color: 'Rang', active: 'Faol', actions: 'Amallar',
      activate: 'Faollashtirish', deactivate: 'Faolsizlantirish', verify: 'Tasdiqlash', reject: 'Rad etish', approve: 'Tasdiqlash',
      pending: 'Kutilmoqda', verified: 'Tasdiqlangan', unverified: 'Tasdiqlanmagan',
      user: 'Foydalanuvchi', role: 'Rol', status: 'Holati', moderation: 'Moderatsiya', reorder: 'Tartiblash',
    },
    common: {
      loading: 'Yuklanmoqda...', error: 'Xatolik', retry: 'Qayta urinish', cancel: 'Bekor qilish', confirm: 'Tasdiqlash',
      delete: 'O\'chirish', edit: 'Tahrirlash', add: 'Qo\'shish', save: 'Saqlash', close: 'Yopish', back: 'Orqaga',
      next: 'Keyingi', previous: 'Oldingi', of: '/', page: 'Sahifa', notFound: 'Sahifa topilmadi',
      notFoundDesc: 'Sahifa mavjud emas yoki ko\'chirilgan bo\'lishi mumkin.',
      goHome: 'Bosh sahifaga qaytish', networkError: 'Tarmoq xatosi', networkErrorDesc: 'Internetga ulanishni tekshiring.',
      search: 'Qidirish', filter: 'Filtr', sort: 'Saralash', clear: 'Tozalash', all: 'Barchasi', yes: 'Ha', no: 'Yo\'q',
      from: 'Dan', to: 'Ga', free: 'Bepul', paid: 'Pullik', today: 'Bugun', tomorrow: 'Ertaga', thisWeek: 'Bu hafta', thisMonth: 'Bu oy',
    },
    footer: {
      about: 'Smart Asaka haqida', aboutDesc: 'O\'zbekistonning ishonchli biznes katalogi va marketplace platformasi.',
      quickLinks: 'Tezkor havolalar', forBusiness: 'Biznes uchun', support: 'Yordam',
      rights: 'Barcha huquqlar himoyalangan', privacy: 'Maxfiylik', terms: 'Shartlar', cookies: 'Kuki',
      newsletter: 'Yangiliklar', newsletterDesc: 'Yangi bizneslar va tadbirlardan xabardor bo\'ling.',
      subscribe: 'Obuna bo\'lish', emailPlaceholder: 'Email manzilingiz',
    },
  },
  ru: {
    nav: {
      businesses: 'Бизнесы', categories: 'Категории', events: 'События', about: 'О нас', contact: 'Контакты',
      signIn: 'Войти', signUp: 'Регистрация', dashboard: 'Панель управления', favorites: 'Избранное',
    },
    search: {
      placeholder: 'Ищите бизнесы, категории или услуги...',
      button: 'Поиск', filters: 'Фильтры', sort: 'Сортировка', clearAll: 'Очистить фильтры',
      category: 'Категория', rating: 'Рейтинг', location: 'Местоположение', openNow: 'Открыто сейчас',
      allCategories: 'Все категории', allLocations: 'Все города',
      sortBy: 'Сортировать', relevance: 'Релевантность', ratingDesc: 'По рейтингу', nameAsc: 'По названию', reviews: 'Отзывы',
      results: 'результатов', noResults: 'Результаты не найдены', noResultsDesc: 'Попробуйте изменить фильтры.',
      activeFilters: 'Активные фильтры',
    },
    home: {
      heroTitle: 'Откройте бизнесы Узбекистана',
      heroSubtitle: 'От Андижана до всей страны — надёжные бизнесы, события и услуги в одном месте.',
      searchPlaceholder: 'Ищите бизнес или услугу...',
      statsBusinesses: 'Бизнесов', statsCategories: 'Категорий', statsReviews: 'Отзывов', statsCities: 'Городов',
      browseCategories: 'Просмотр категорий', browseCategoriesDesc: 'Найдите нужную вам услугу',
      featuredBusinesses: 'Рекомендуемые бизнесы', featuredBusinessesDesc: 'Лучшие по рейтингу бизнесы',
      upcomingEvents: 'Предстоящие события', upcomingEventsDesc: 'События, которые скоро пройдут',
      listYourBusiness: 'Добавьте свой бизнес', listYourBusinessDesc: 'Достигните тысяч клиентов и развивайте бизнес.',
      listCta: 'Начать бесплатно', viewAll: 'Смотреть все',
      promoted: 'Реклама', sponsored: 'Спонсор', verified: 'Проверен',
    },
    business: {
      call: 'Позвонить', directions: 'Маршрут', website: 'Сайт', save: 'Сохранить', share: 'Поделиться', saved: 'Сохранено',
      openNow: 'Открыто сейчас', closedNow: 'Закрыто', hours: 'Часы работы', reviews: 'Отзывы',
      writeReview: 'Написать отзыв', rating: 'Рейтинг', basedOn: 'на основе', reviews2: 'отзывов',
      helpful: 'Полезно', ownerResponse: 'Ответ', contact: 'Контакты', features: 'Возможности', photos: 'Фото', about: 'О бизнесе',
      gallery: 'Галерея', location: 'Местоположение', overview: 'Обзор',
    },
    events: {
      title: 'События', subtitle: 'Откройте события Андижана и всего Узбекистана',
      type: 'Тип', date: 'Дата', location: 'Местоположение', allTypes: 'Все типы', allDates: 'Все даты',
      free: 'Бесплатно', attending: 'Участников', rsvp: 'Зарегистрироваться', rsvped: 'Вы зарегистрированы',
      share: 'Поделиться', organizer: 'Организатор', description: 'Описание', details: 'Подробности',
      capacity: 'Вместимость', attendees: 'Участники', upcoming: 'Предстоящие', past: 'Прошедшие',
      noEvents: 'События не найдены', noEventsDesc: 'Попробуйте изменить фильтры.',
    },
    auth: {
      signUp: 'Регистрация', signIn: 'Вход', fullName: 'Полное имя', phone: 'Телефон', email: 'Email',
      emailOptional: 'Email (необязательно)', password: 'Пароль', confirmPassword: 'Подтвердите пароль',
      terms: 'Условия', termsAgree: 'Я согласен с условиями использования и политикой конфиденциальности',
      createAccount: 'Создать аккаунт', haveAccount: 'Уже есть аккаунт?', noAccount: 'Нет аккаунта?',
      forgotPassword: 'Забыли пароль?', role: 'Выберите роль',
      roleCustomer: 'Клиент', roleCustomerDesc: 'Ищите, сохраняйте и оценивайте бизнесы',
      roleBusiness: 'Владелец бизнеса', roleBusinessDesc: 'Управляйте и развивайте свой бизнес',
      roleAdmin: 'Администратор', roleAdminDesc: 'Управляйте платформой',
      showPassword: 'Показать пароль', hidePassword: 'Скрыть пароль',
      welcome: 'Добро пожаловать', welcomeBack: 'С возвращением', signInSubtitle: 'Войдите в аккаунт',
      signUpSubtitle: 'Присоединяйтесь к Smart Asaka',
    },
    user: {
      profile: 'Профиль', savedBusinesses: 'Сохранённые бизнесы', myReviews: 'Мои отзывы', settings: 'Настройки',
      accountSettings: 'Настройки аккаунта', name: 'Имя', phone: 'Телефон', email: 'Email',
      language: 'Язык', theme: 'Тема', light: 'Светлая', dark: 'Тёмная',
      save: 'Сохранить', logout: 'Выйти', noSaved: 'Нет сохранённых бизнесов', noSavedDesc: 'Нажмите на сердечко, чтобы сохранить.',
      noReviews: 'Нет отзывов', noReviewsDesc: 'Начните писать отзывы о бизнесах.',
      memberSince: 'Участник с', joined: 'Присоединился',
    },
    dashboard: {
      overview: 'Обзор', profile: 'Профиль', photos: 'Фото', hours: 'Часы', reviews: 'Отзывы',
      events: 'События', ads: 'Реклама', analytics: 'Аналитика',
      totalViews: 'Всего просмотров', totalReviews: 'Всего отзывов', avgRating: 'Средний рейтинг', totalSaves: 'Всего сохранений',
      editProfile: 'Редактировать профиль', businessName: 'Название бизнеса', description: 'Описание', phone: 'Телефон', address: 'Адрес', website: 'Сайт', save: 'Сохранить',
      managePhotos: 'Управление фото', uploadPhoto: 'Загрузить фото',
      manageHours: 'Управление часами', replyToReview: 'Ответить на отзыв',
      createEvent: 'Создать событие', manageEvents: 'Управление событиями',
      createAd: 'Создать рекламу', adPerformance: 'Эффективность рекламы',
      views: 'Просмотры', clicks: 'Клики', ctr: 'CTR', impressions: 'Показы',
      weeklyViews: 'Просмотры за неделю', ratingTrend: 'Тренд рейтинга', reviewDistribution: 'Распределение отзывов',
    },
    admin: {
      overview: 'Обзор', categories: 'Категории', businesses: 'Бизнесы', reviews: 'Отзывы', events: 'События', ads: 'Реклама', users: 'Пользователи',
      totalBusinesses: 'Всего бизнесов', totalUsers: 'Всего пользователей', pendingVerifications: 'Ожидают проверки', pendingReviews: 'Ожидают модерации',
      manageCategories: 'Управление категориями', addCategory: 'Добавить категорию', editCategory: 'Редактировать категорию',
      name: 'Название', slug: 'Slug', icon: 'Иконка', color: 'Цвет', active: 'Активна', actions: 'Действия',
      activate: 'Активировать', deactivate: 'Деактивировать', verify: 'Проверить', reject: 'Отклонить', approve: 'Одобрить',
      pending: 'Ожидает', verified: 'Проверен', unverified: 'Не проверен',
      user: 'Пользователь', role: 'Роль', status: 'Статус', moderation: 'Модерация', reorder: 'Переупорядочить',
    },
    common: {
      loading: 'Загрузка...', error: 'Ошибка', retry: 'Повторить', cancel: 'Отмена', confirm: 'Подтвердить',
      delete: 'Удалить', edit: 'Редактировать', add: 'Добавить', save: 'Сохранить', close: 'Закрыть', back: 'Назад',
      next: 'Далее', previous: 'Назад', of: '/', page: 'Страница', notFound: 'Страница не найдена',
      notFoundDesc: 'Страница не существует или была перемещена.',
      goHome: 'На главную', networkError: 'Сетевая ошибка', networkErrorDesc: 'Проверьте подключение к интернету.',
      search: 'Поиск', filter: 'Фильтр', sort: 'Сортировка', clear: 'Очистить', all: 'Все', yes: 'Да', no: 'Нет',
      from: 'От', to: 'До', free: 'Бесплатно', paid: 'Платно', today: 'Сегодня', tomorrow: 'Завтра', thisWeek: 'На этой неделе', thisMonth: 'В этом месяце',
    },
    footer: {
      about: 'О Smart Asaka', aboutDesc: 'Надёжный бизнес-каталог и маркетплейс Узбекистана.',
      quickLinks: 'Быстрые ссылки', forBusiness: 'Для бизнеса', support: 'Поддержка',
      rights: 'Все права защищены', privacy: 'Конфиденциальность', terms: 'Условия', cookies: 'Cookies',
      newsletter: 'Рассылка', newsletterDesc: 'Будьте в курсе новых бизнесов и событий.',
      subscribe: 'Подписаться', emailPlaceholder: 'Ваш email',
    },
  },
  en: {
    nav: {
      businesses: 'Businesses', categories: 'Categories', events: 'Events', about: 'About', contact: 'Contact',
      signIn: 'Sign In', signUp: 'Sign Up', dashboard: 'Dashboard', favorites: 'Favorites',
    },
    search: {
      placeholder: 'Search businesses, categories, or services...',
      button: 'Search', filters: 'Filters', sort: 'Sort', clearAll: 'Clear all filters',
      category: 'Category', rating: 'Rating', location: 'Location', openNow: 'Open now',
      allCategories: 'All categories', allLocations: 'All cities',
      sortBy: 'Sort by', relevance: 'Relevance', ratingDesc: 'Rating: High to Low', nameAsc: 'Name: A to Z', reviews: 'Reviews',
      results: 'results', noResults: 'No results found', noResultsDesc: 'Try adjusting your filters or search terms.',
      activeFilters: 'Active filters',
    },
    home: {
      heroTitle: 'Discover businesses across Uzbekistan',
      heroSubtitle: 'From Andijan to nationwide — trusted businesses, events, and services all in one place.',
      searchPlaceholder: 'Search for a business or service...',
      statsBusinesses: 'Businesses', statsCategories: 'Categories', statsReviews: 'Reviews', statsCities: 'Cities',
      browseCategories: 'Browse categories', browseCategoriesDesc: 'Find the service you need',
      featuredBusinesses: 'Featured businesses', featuredBusinessesDesc: 'Top-rated businesses in your area',
      upcomingEvents: 'Upcoming events', upcomingEventsDesc: 'Events happening soon near you',
      listYourBusiness: 'List your business', listYourBusinessDesc: 'Reach thousands of customers and grow your business.',
      listCta: 'Get started free', viewAll: 'View all',
      promoted: 'Promoted', sponsored: 'Sponsored', verified: 'Verified',
    },
    business: {
      call: 'Call', directions: 'Directions', website: 'Website', save: 'Save', share: 'Share', saved: 'Saved',
      openNow: 'Open now', closedNow: 'Closed', hours: 'Hours', reviews: 'Reviews',
      writeReview: 'Write a review', rating: 'Rating', basedOn: 'based on', reviews2: 'reviews',
      helpful: 'Helpful', ownerResponse: 'Response', contact: 'Contact', features: 'Features', photos: 'Photos', about: 'About',
      gallery: 'Gallery', location: 'Location', overview: 'Overview',
    },
    events: {
      title: 'Events', subtitle: 'Discover events across Andijan and all of Uzbekistan',
      type: 'Type', date: 'Date', location: 'Location', allTypes: 'All types', allDates: 'All dates',
      free: 'Free', attending: 'Attending', rsvp: 'RSVP', rsvped: 'You\'re going',
      share: 'Share', organizer: 'Organizer', description: 'Description', details: 'Details',
      capacity: 'Capacity', attendees: 'Attendees', upcoming: 'Upcoming', past: 'Past',
      noEvents: 'No events found', noEventsDesc: 'Try adjusting your filters.',
    },
    auth: {
      signUp: 'Sign Up', signIn: 'Sign In', fullName: 'Full name', phone: 'Phone', email: 'Email',
      emailOptional: 'Email (optional)', password: 'Password', confirmPassword: 'Confirm password',
      terms: 'Terms', termsAgree: 'I agree to the Terms of Service and Privacy Policy',
      createAccount: 'Create account', haveAccount: 'Already have an account?', noAccount: 'Don\'t have an account?',
      forgotPassword: 'Forgot password?', role: 'Choose your role',
      roleCustomer: 'Customer', roleCustomerDesc: 'Discover, save, and review businesses',
      roleBusiness: 'Business Owner', roleBusinessDesc: 'Manage and grow your business',
      roleAdmin: 'Administrator', roleAdminDesc: 'Manage the platform',
      showPassword: 'Show password', hidePassword: 'Hide password',
      welcome: 'Welcome', welcomeBack: 'Welcome back', signInSubtitle: 'Sign in to your account',
      signUpSubtitle: 'Join Smart Asaka today',
    },
    user: {
      profile: 'Profile', savedBusinesses: 'Saved businesses', myReviews: 'My reviews', settings: 'Settings',
      accountSettings: 'Account settings', name: 'Name', phone: 'Phone', email: 'Email',
      language: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark',
      save: 'Save', logout: 'Log out', noSaved: 'No saved businesses', noSavedDesc: 'Tap the heart icon to save businesses.',
      noReviews: 'No reviews yet', noReviewsDesc: 'Start writing reviews for businesses you\'ve visited.',
      memberSince: 'Member since', joined: 'Joined',
    },
    dashboard: {
      overview: 'Overview', profile: 'Profile', photos: 'Photos', hours: 'Hours', reviews: 'Reviews',
      events: 'Events', ads: 'Ads', analytics: 'Analytics',
      totalViews: 'Total views', totalReviews: 'Total reviews', avgRating: 'Average rating', totalSaves: 'Total saves',
      editProfile: 'Edit profile', businessName: 'Business name', description: 'Description', phone: 'Phone', address: 'Address', website: 'Website', save: 'Save',
      managePhotos: 'Manage photos', uploadPhoto: 'Upload photo',
      manageHours: 'Manage hours', replyToReview: 'Reply to review',
      createEvent: 'Create event', manageEvents: 'Manage events',
      createAd: 'Create ad', adPerformance: 'Ad performance',
      views: 'Views', clicks: 'Clicks', ctr: 'CTR', impressions: 'Impressions',
      weeklyViews: 'Weekly views', ratingTrend: 'Rating trend', reviewDistribution: 'Review distribution',
    },
    admin: {
      overview: 'Overview', categories: 'Categories', businesses: 'Businesses', reviews: 'Reviews', events: 'Events', ads: 'Ads', users: 'Users',
      totalBusinesses: 'Total businesses', totalUsers: 'Total users', pendingVerifications: 'Pending verifications', pendingReviews: 'Pending moderation',
      manageCategories: 'Manage categories', addCategory: 'Add category', editCategory: 'Edit category',
      name: 'Name', slug: 'Slug', icon: 'Icon', color: 'Color', active: 'Active', actions: 'Actions',
      activate: 'Activate', deactivate: 'Deactivate', verify: 'Verify', reject: 'Reject', approve: 'Approve',
      pending: 'Pending', verified: 'Verified', unverified: 'Unverified',
      user: 'User', role: 'Role', status: 'Status', moderation: 'Moderation', reorder: 'Reorder',
    },
    common: {
      loading: 'Loading...', error: 'Error', retry: 'Retry', cancel: 'Cancel', confirm: 'Confirm',
      delete: 'Delete', edit: 'Edit', add: 'Add', save: 'Save', close: 'Close', back: 'Back',
      next: 'Next', previous: 'Previous', of: 'of', page: 'Page', notFound: 'Page not found',
      notFoundDesc: 'The page you\'re looking for doesn\'t exist or has been moved.',
      goHome: 'Go home', networkError: 'Network error', networkErrorDesc: 'Please check your internet connection.',
      search: 'Search', filter: 'Filter', sort: 'Sort', clear: 'Clear', all: 'All', yes: 'Yes', no: 'No',
      from: 'From', to: 'To', free: 'Free', paid: 'Paid', today: 'Today', tomorrow: 'Tomorrow', thisWeek: 'This week', thisMonth: 'This month',
    },
    footer: {
      about: 'About Smart Asaka', aboutDesc: 'Uzbekistan\'s trusted business directory and marketplace platform.',
      quickLinks: 'Quick links', forBusiness: 'For business', support: 'Support',
      rights: 'All rights reserved', privacy: 'Privacy', terms: 'Terms', cookies: 'Cookies',
      newsletter: 'Newsletter', newsletterDesc: 'Stay updated on new businesses and events.',
      subscribe: 'Subscribe', emailPlaceholder: 'Your email address',
    },
  },
};
