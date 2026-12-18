/* Единый источник данных сайта: изображения, услуги, цены, отзывы, расписание и контакты. */

export const IMAGES = {
  heroMain:
    "https://images.pexels.com/photos/4401535/pexels-photo-4401535.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  heroSecondary:
    "https://images.pexels.com/photos/6757426/pexels-photo-6757426.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  heroBadge:
    "https://images.pexels.com/photos/9462206/pexels-photo-9462206.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2",
  aboutTeam:
    "https://images.pexels.com/photos/9462192/pexels-photo-9462192.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&dpr=2",
  aboutEquipment:
    "https://images.pexels.com/photos/6195273/pexels-photo-6195273.jpeg?auto=compress&cs=tinysrgb&w=900&h=650&dpr=2",
  aboutInterior:
    "https://images.pexels.com/photos/7587783/pexels-photo-7587783.jpeg?auto=compress&cs=tinysrgb&w=900&h=650&dpr=2",
  ctaWorker:
    "https://images.pexels.com/photos/8273517/pexels-photo-8273517.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&dpr=2",
  contactInterior:
    "https://images.pexels.com/photos/12277201/pexels-photo-12277201.jpeg?auto=compress&cs=tinysrgb&w=900&h=650&dpr=2",
  bookingSide:
    "https://images.pexels.com/photos/4107284/pexels-photo-4107284.jpeg?auto=compress&cs=tinysrgb&w=900&h=700&dpr=2",
  galleryWorker:
    "https://images.pexels.com/photos/9462731/pexels-photo-9462731.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  gallerySofa:
    "https://images.pexels.com/photos/4401538/pexels-photo-4401538.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryPillow:
    "https://images.pexels.com/photos/4401537/pexels-photo-4401537.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  gallerySpray:
    "https://images.pexels.com/photos/28576625/pexels-photo-28576625.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryRugs:
    "https://images.pexels.com/photos/6114346/pexels-photo-6114346.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryFoam:
    "https://images.pexels.com/photos/32908422/pexels-photo-32908422.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryGloves:
    "https://images.pexels.com/photos/9462638/pexels-photo-9462638.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryHousekeeper:
    "https://images.pexels.com/photos/9462193/pexels-photo-9462193.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryLaundry:
    "https://images.pexels.com/photos/8774570/pexels-photo-8774570.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryBrush:
    "https://images.pexels.com/photos/32155482/pexels-photo-32155482.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  galleryBlueFabric:
    "https://images.pexels.com/photos/14422485/pexels-photo-14422485.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  beforeStain:
    "https://images.pexels.com/photos/5233260/pexels-photo-5233260.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  afterClean:
    "https://images.pexels.com/photos/7179501/pexels-photo-7179501.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  beforeSofa:
    "https://images.pexels.com/photos/4401537/pexels-photo-4401537.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  afterSofa:
    "https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  beforeCarpet:
    "https://images.pexels.com/photos/32155482/pexels-photo-32155482.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  afterCarpet:
    "https://images.pexels.com/photos/6786958/pexels-photo-6786958.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  beforeChair:
    "https://images.pexels.com/photos/5233285/pexels-photo-5233285.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
  afterChair:
    "https://images.pexels.com/photos/3965534/pexels-photo-3965534.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2",
} as const;

export const HERO = {
  badge: "Химчистка премиум-класса с выездом на дом",
  title: "Ваши ковры и мебель — как новые",
  titleAccent: "как новые",
  subtitle:
    "Глубокая профессиональная чистка ковров, диванов и кресел прямо у вас дома. Удаляем пятна, запахи и аллергены, возвращаем яркость цветам. Гарантия результата — или вернём деньги.",
  primaryCta: "Записаться на чистку",
  secondaryCta: "Рассчитать стоимость",
  stats: [
    { value: "12", suffix: " лет", label: "на рынке химчистки" },
    { value: "18 400", suffix: "+", label: "выполненных заказов" },
    { value: "98", suffix: "%", label: "клиентов рекомендуют нас" },
  ],
  trustPoints: [
    "Выезд мастера в течение 2 часов",
    "Безопасные гипоаллергенные средства",
    "Гарантия на все виды работ",
  ],
};

export const SERVICES = [
  {
    id: "carpet",
    title: "Химчистка ковров",
    price: "от 250 ₽/м²",
    duration: "1–2 часа",
    description:
      "Глубокая чистка ковров и ковролина экстрактором с удалением въевшихся пятен и запахов.",
    features: ["Удаление шерсти животных", "Антибактериальная обработка", "Ароматизация"],
    image: IMAGES.galleryRugs,
  },
  {
    id: "sofa",
    title: "Чистка диванов",
    price: "от 1 900 ₽",
    duration: "1,5–3 часа",
    description:
      "Деликатная чистка дивана любой сложности: велюр, рогожка, флок, натуральная кожа.",
    features: ["Аквачистка и сухая чистка", "Удаление следов от ручек", "Обработка от пылевых клещей"],
    image: IMAGES.gallerySofa,
  },
  {
    id: "upholstery",
    title: "Кресла и стулья",
    price: "от 450 ₽/ед.",
    duration: "40–90 мин",
    description:
      "Возвращаем свежесть креслам, стульям и пуфам — даже при сильных загрязнениях.",
    features: ["Чистка обивки на месте", "Тонировка потёртостей кожи", "Защита от пятен"],
    image: IMAGES.afterChair,
  },
  {
    id: "mattress",
    title: "Химчистка матрасов",
    price: "от 1 500 ₽",
    duration: "1–2 часа",
    description:
      "Гигиеническая чистка матраса с удалением следов пота, клещей и аллергенов.",
    features: ["Сушка без демонтажа", "Обработка паром", "Антиаллергенная пропитка"],
    image: IMAGES.galleryBlueFabric,
  },
  {
    id: "auto",
    title: "Химчистка авто",
    price: "от 4 500 ₽",
    duration: "2–4 часа",
    description:
      "Комплексная химчистка салона автомобиля с сухой обработкой потолка.",
    features: ["Полировка пластика", "Удаление запахов", "Кондиционер для кожи"],
    image: IMAGES.beforeChair,
  },
  {
    id: "curtains",
    title: "Чистка штор и тюля",
    price: "от 900 ₽",
    duration: "1–1,5 часа",
    description:
      "Чистим шторы и тюль на весу, не снимая карнизы, — без складок и усадки ткани.",
    features: ["Обработка паром", "Антистатический эффект", "Освежение цвета"],
    image: IMAGES.galleryHousekeeper,
  },
];

export const ADVANTAGES = [
  {
    icon: "Clock",
    title: "Выезд за 2 часа",
    description: "Мастер приедет в день обращения — работаем без выходных с 8:00 до 22:00.",
  },
  {
    icon: "ShieldCheck",
    title: "Гарантия результата",
    description: "Не справились с пятном? Вернём деньги или сделаем повторную чистку бесплатно.",
  },
  {
    icon: "Leaf",
    title: "Безопасные средства",
    description: "Используем гипоаллергенную химию, сертифицированную для детских комнат.",
  },
  {
    icon: "Droplets",
    title: "Быстрая сушка",
    description: "Профессиональная экстракция: мебель высыхает за 2–4 часа, без сырости и плесени.",
  },
  {
    icon: "BadgePercent",
    title: "Честные цены",
    description: "Стоимость называем до начала работ. Никаких доплат «за сложность» по факту.",
  },
  {
    icon: "Sparkles",
    title: "Опытные мастера",
    description: "Все специалисты с опытом от 3 лет и личным набором профессиональной техники.",
  },
];

export const PRICING = [
  { item: "Диван 2-местный", price: 1900, unit: "шт", note: "любая ткань" },
  { item: "Диван 3-местный", price: 2400, unit: "шт", note: "угловой +30%" },
  { item: "Кресло", price: 650, unit: "шт", note: "кожа +200 ₽" },
  { item: "Стул", price: 250, unit: "шт", note: "от 6 шт — скидка" },
  { item: "Ковролин на полу", price: 220, unit: "м²", note: "с выездом" },
  { item: "Ковёр (снятие/навес)", price: 350, unit: "м²", note: "с сушкой" },
  { item: "Матрас 2-спальный", price: 2200, unit: "шт", note: "односторонняя чистка" },
  { item: "Салон автомобиля", price: 4500, unit: "шт", note: "комплекс" },
];

export const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Заявка или звонок",
    description: "Оставьте заявку на сайте или позвоните — уточним детали и подберём время.",
  },
  {
    step: "02",
    title: "Осмотр и цена",
    description: "Мастер оценивает степень загрязнения и называет финальную стоимость до начала работ.",
  },
  {
    step: "03",
    title: "Чистка на месте",
    description: "Профессиональная экстракционная чистка с выведением пятен прямо у вас дома.",
  },
  {
    step: "04",
    title: "Приёмка и гарантия",
    description: "Вы принимаете работу, получаете чек и гарантию. Оплата после результата.",
  },
];

export const GALLERY = [
  { src: IMAGES.galleryWorker, caption: "Мойка окон и зеркал", tag: "Уборка" },
  { src: IMAGES.gallerySofa, caption: "Чистка дивана экстрактором", tag: "Мебель" },
  { src: IMAGES.galleryPillow, caption: "Деликатная чистка подушек", tag: "Мебель" },
  { src: IMAGES.gallerySpray, caption: "Безопасные средства", tag: "Материалы" },
  { src: IMAGES.galleryRugs, caption: "Магазин ковров партнёра", tag: "Ковры" },
  { src: IMAGES.galleryFoam, caption: "Пенный метод чистки", tag: "Технологии" },
  { src: IMAGES.galleryGloves, caption: "Работа в перчатках", tag: "Гигиена" },
  { src: IMAGES.galleryHousekeeper, caption: "Финальная приёмка", tag: "Сервис" },
  { src: IMAGES.galleryLaundry, caption: "Цех стирки ковров", tag: "Цех" },
  { src: IMAGES.galleryBrush, caption: "Механическая чистка", tag: "Ковры" },
  { src: IMAGES.galleryBlueFabric, caption: "После экстракции", tag: "Результат" },
  { src: IMAGES.galleryGloves, caption: "Обработка плинтусов", tag: "Уборка" },
];

export const BEFORE_AFTER = [
  {
    title: "Диван после ремонта",
    before: IMAGES.beforeStain,
    after: IMAGES.afterClean,
    result: "Удалены следы краски и пыль — 2 часа работы",
  },
  {
    title: "Кресло у окна",
    before: IMAGES.beforeSofa,
    after: IMAGES.afterSofa,
    result: "Выцветшая обивка обрела свежий цвет",
  },
  {
    title: "Ковёр в гостиной",
    before: IMAGES.beforeCarpet,
    after: IMAGES.afterCarpet,
    result: "Ушли въевшиеся пятна и запах",
  },
  {
    title: "Автокресло",
    before: IMAGES.beforeChair,
    after: IMAGES.afterChair,
    result: "Полная химчистка с дезинфекцией",
  },
];

export const TEAM = [
  {
    name: "Анна Соколова",
    role: "Мастер химчистки",
    experience: "6 лет опыта",
    avatar: IMAGES.heroBadge,
    rating: 4.9,
    specialties: ["Диваны", "Ковры"],
  },
  {
    name: "Дмитрий Ковалёв",
    role: "Старший технолог",
    experience: "9 лет опыта",
    avatar: IMAGES.aboutEquipment,
    rating: 5.0,
    specialties: ["Автосалоны", "Матрасы"],
  },
  {
    name: "Марина Иванова",
    role: "Мастер по текстилю",
    experience: "4 года опыта",
    avatar: IMAGES.galleryHousekeeper,
    rating: 4.8,
    specialties: ["Шторы", "Кресла"],
  },
  {
    name: "Игорь Петров",
    role: "Мастер-универсал",
    experience: "5 лет опыта",
    avatar: IMAGES.ctaWorker,
    rating: 4.9,
    specialties: ["Ковролин", "Диваны"],
  },
];

export const BOOKING = {
  title: "Запишитесь на удобное время",
  subtitle:
    "Выберите дату, свободный слот и укажите контакты — подтвердим запись в течение 15 минут.",
  timeSlots: [
    { time: "09:00 – 11:00", available: true },
    { time: "11:00 – 13:00", available: true },
    { time: "13:00 – 15:00", available: false },
    { time: "15:00 – 17:00", available: true },
    { time: "17:00 – 19:00", available: true },
    { time: "19:00 – 21:00", available: false },
  ],
  serviceOptions: ["Диван", "Кресла/стулья", "Ковёр/ковролин", "Матрас", "Автосалон", "Несколько позиций"],
  durationHint: "Мастер приедет в начало слота. Точное время подтвердим по телефону.",
};

export const REVIEWS_SEED = [
  {
    id: "r1",
    author: "Елена В.",
    date: "10 декабря 2026",
    rating: 5,
    service: "Диван",
    text: "Диван после двух детей выглядел ужасно. Мастер приехал вовремя, за 2 часа вернул ему вид как из магазина. Запах сырости исчез полностью!",
    avatar: IMAGES.gallerySofa,
  },
  {
    id: "r2",
    author: "Максим Т.",
    date: "3 декабря 2026",
    rating: 5,
    service: "Ковёр",
    text: "Заказывал чистку большого ковра 18 м². Приятная цена, работу приняли сразу. Отдельное спасибо за аккуратность — ничего не намокло.",
    avatar: IMAGES.galleryRugs,
  },
  {
    id: "r3",
    author: "Ольга К.",
    date: "28 ноября 2026",
    rating: 4,
    service: "Матрас",
    text: "Почистили матрас после болезни ребёнка. Всё подробно объяснили, обработали паром. Немного долго сушили, но результат отличный.",
    avatar: IMAGES.galleryBlueFabric,
  },
  {
    id: "r4",
    author: "Сергей Д.",
    date: "21 ноября 2026",
    rating: 5,
    service: "Автосалон",
    text: "Химчистка салона автомобиля на высоте. Убрали пятна от кофе и запах табака. Машина как из салона!",
    avatar: IMAGES.beforeChair,
  },
];

export const FAQ = [
  {
    question: "Сколько сохнет мебель после чистки?",
    answer:
      "В среднем 2–4 часа при хорошей вентиляции. Мы используем экстракторы с мощным всасыванием, поэтому мебель остаётся лишь слегка влажной — сидеть на диване можно уже вечером.",
  },
  {
    question: "Безопасны ли средства для детей и животных?",
    answer:
      "Да. Мы работаем на сертифицированной гипоаллергенной химии без агрессивных растворителей. После высыхания обработанные поверхности полностью безопасны, а средства не оставляют запаха.",
  },
  {
    question: "Удаляете ли вы старые пятна и запахи?",
    answer:
      "В 90% случаев — да. Для сложных пятен (кофе, кровь, моча, маркер) используем специальные составы и пятновыводители. Если пятно въелось в волокна красителя, честно предупредим о риске до начала работ.",
  },
  {
    question: "Нужно ли что-то готовить к визиту мастера?",
    answer:
      "Достаточно освободить доступ к мебели и убрать ценные вещи. Всё остальное — технику, средства, укрывные плёнки — мастер привозит с собой.",
  },
  {
    question: "Работаете ли вы с корпоративными клиентами?",
    answer:
      "Да, обслуживаем офисы, отели, рестораны и фитнес-клубы. Предоставляем договор, закрывающие документы и гибкий график — в том числе ночную чистку.",
  },
  {
    question: "Как можно оплатить услугу?",
    answer:
      "Оплата после приёмки работ: наличными, картой или переводом. Для юрлиц — по счёту с отсрочкой платежа.",
  },
];

export const CONTACTS = {
  phone: "+7 (495) 123-45-67",
  phoneHref: "tel:+74951234567",
  whatsapp: "+7 (925) 765-43-21",
  email: "hello@chistyi-dom.ru",
  address: "г. Москва, ул. Чистая, д. 15, стр. 2",
  hours: "Ежедневно с 8:00 до 22:00",
  districts: "Выезжаем по Москве и области (до 40 км от МКАД)",
};

export const FOOTER_LINKS = {
  services: ["Химчистка ковров", "Чистка диванов", "Матрасы", "Автосалоны", "Шторы"],
  company: ["О нас", "Команда", "Цены", "Отзывы", "Вопросы и ответы"],
  contacts: CONTACTS,
};

export const SITE = {
  name: "Чистый Дом",
  tagline: "Профессиональная химчистка ковров и мебели",
  workSince: 2014,
  reviewsAvg: "4.9",
  reviewsCount: "2 314",
  districts: [
    "Центральный АО",
    "Северный АО",
    "Северо-Западный АО",
    "Западный АО",
    "Юго-Западный АО",
    "Южный АО",
    "Юго-Восточный АО",
    "Восточный АО",
    "Северо-Восточный АО",
    "Зеленоград",
    "Новомосковский АО",
    "Московская область",
  ],
  guarantees: [
    "Деньги назад — если результат не устроил",
    "Повторная чистка бесплатно в течение 14 дней",
    "Страхование ответственности на 1 млн ₽",
    "Фиксированная цена до начала работ",
  ],
  cta: {
    title: "Не откладывайте чистоту — запишитесь сегодня",
    subtitle:
      "Оставьте заявку, и мастер приедет уже сегодня. Первым клиентам в этот день — скидка 10% на первый заказ.",
    button: "Выбрать время",
  },
};

export const ADDONS = [
  { title: "Защита ткани (скотчгард)", price: "+30%", category: "home", icon: "Sofa", description: "Покрытие защищает обивку от новых пятен до 6 месяцев." },
  { title: "Удаление запахов (озонирование)", price: "+900 ₽", category: "home", icon: "Wind", description: "Полностью нейтрализует запахи табака, животных и сырости." },
  { title: "Антибактериальная обработка", price: "+500 ₽", category: "home", icon: "Baby", description: "Обработка паром против бактерий и пылевых клещей — безопасна для детей." },
  { title: "Химчистка потолка авто", price: "+1 200 ₽", category: "auto", icon: "Car", description: "Деликатная сухая чистка потолка без провисания ткани." },
  { title: "Кондиционер для кожи", price: "+700 ₽", category: "auto", icon: "Car", description: "Питание и защита кожаных сидений от растрескивания." },
  { title: "Ночная чистка для офисов", price: "x1.2", category: "pro", icon: "Building2", description: "Работаем ночью, чтобы не мешать рабочему дню вашего бизнеса." },
];

export const NAV_LINKS = [
  { label: "Главная", href: "#hero" },
  { label: "Услуги", href: "#services" },
  { label: "Цены", href: "#pricing" },
  { label: "До/После", href: "#before-after" },
  { label: "Отзывы", href: "#reviews" },
  { label: "Бронирование", href: "#booking" },
  { label: "Контакты", href: "#contacts" },
];
