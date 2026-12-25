import type { Locale } from "@/i18n/config";
import type { ApCategory, ApFormat, ExamComponentType, MajorId, DeliveryMode } from "@/lib/apSubjects";

export type NavStrings = {
  subjects: string;
  about: string;
  dates: string;
  faq: string;
  contact: string;
  register: string;
};

export type Dictionary = {
  meta: { title: string; description: string; subjectSuffix: string };
  nav: NavStrings;
  hero: {
    title: string;
    subtitle: string;
    ctaRegister: string;
    ctaExplore: string;
  };
  heroBoard: {
    standardIn: string;
    lateIn: string;
    closed: string;
    deadline: string;
    units: [string, string, string, string];
    board: string;
    all: string;
    pause: string;
    play: string;
    page: string;
  };
  about: {
    heading: string;
    lead: string;
    body: string[];
    points: { title: string; body: string }[];
  };
  subjects: {
    heading: string;
    subheading: string;
    categories: Record<ApCategory, string>;
    formatLabels: Record<ApFormat, string>;
    formatLabel: string;
    durationLabel: string;
    tba: string;
    registerBtn: string;
    detailsBtn: string;
  };
  majors: {
    heading: string;
    subheading: string;
    prompt: string;
    hint: string;
    resultLabel: string;
    labels: Record<MajorId, string>;
  };
  why: {
    heading: string;
    subheading: string;
    items: { title: string; body: string }[];
  };
  process: {
    heading: string;
    subheading: string;
    steps: { title: string; body: string }[];
  };
  dates: {
    heading: string;
    subheading: string;
    window: string;
    colDate: string;
    colMorning: string;
    colAfternoon: string;
    weekdays: Record<"mon" | "tue" | "wed" | "thu" | "fri", string>;
    note: string;
    deadlinesHeading: string;
    standardLabel: string;
    standardDate: string;
    lateLabel: string;
    lateDate: string;
    openStatus: string;
    closedStatus: string;
  };
  faq: {
    heading: string;
    subheading: string;
    items: { q: string; a: string }[];
  };
  cta: {
    heading: string;
    body: string;
    button: string;
  };
  venue: {
    heading: string;
    city: string;
    address: string;
    centreLine: string;
    directions: string;
  };
  footer: {
    tagline: string;
    linksHeading: string;
    contactHeading: string;
    venueHeading: string;
    rights: string;
  };
  subjectPage: {
    back: string;
    overview: string;
    keyFacts: string;
    formatLabel: string;
    deliveryLabel: string;
    deliveryLabels: Record<DeliveryMode, string>;
    deliveryDescs: Record<DeliveryMode, string>;
    durationLabel: string;
    categoryLabel: string;
    examDateLabel: string;
    official: string;
    registerCta: string;
    registerNote: string;
    related: string;
    notScheduled: string;
    examComponents: string;
    componentQuestions: string;
    componentQuestion: string;
    componentScore: string;
    componentNote: string;
    componentLabels: Record<ExamComponentType, string>;
    whyTake: string;
    recommendedFor: string;
    recommendedForNone: string;
    prepHeading: string;
    prepBody: string;
    atAGlance: string;
  };
};

const en: Dictionary = {
  meta: {
    title: "AP Exams at Innovative Centre — Advanced Placement in Uzbekistan",
    description: "Take College Board AP exams in Samarkand, Uzbekistan. Explore 27 AP subjects, exam formats and the May 2027 schedule, and register via Telegram.",
    subjectSuffix: "AP Exams at Innovative Centre",
  },
  nav: {
    subjects: "Subjects",
    about: "About AP",
    dates: "Exam dates",
    faq: "FAQ",
    contact: "Contact",
    register: "Register",
  },
  hero: {
    title: "Take AP Exams at Innovative Centre",
    subtitle: "Sit official College Board exams in Samarkand, 3–14 May 2027. Choose from 27 subjects and register on Telegram.",
    ctaRegister: "Register via Telegram",
    ctaExplore: "Explore subjects",
  },
  heroBoard: {
    standardIn: "Standard registration closes in", lateIn: "Late registration closes in",
    closed: "Registration for May 2027 is closed", deadline: "Deadline:",
    units: ["days", "hours", "min", "sec"],
    board: "Exam timetable 2027", all: "See all 27 subjects", pause: "Pause timetable", play: "Play timetable", page: "Timetable page",
  },
  about: {
    heading: "What are AP exams?",
    lead:
      "Advanced Placement (AP) is a College Board programme of college-level courses and exams recognised by universities worldwide.",
    body: [
      "AP exams let secondary-school students demonstrate college-level achievement. Each exam is scored 1–5, and strong scores can earn university credit or advanced placement at thousands of universities in the US and beyond.",
      "At Innovative Centre you can register for and sit AP exams locally — no need to travel abroad. Choose a subject below to see what it covers, the exam format and its date in the May 2027 administration.",
    ],
    points: [
      {
        title: "College-level rigour",
        body: "AP courses mirror introductory university courses and are respected by admissions officers.",
      },
      {
        title: "Scored 1 to 5",
        body: "A score of 3 or higher is generally considered passing; many universities grant credit for 4–5.",
      },
      {
        title: "Recognised worldwide",
        body: "Thousands of universities across 60+ countries accept AP scores for credit or placement.",
      },
    ],
  },
  subjects: {
    heading: "AP subjects offered at Innovative Centre",
    subheading:
      "All 27 AP subjects you can register for and sit in Samarkand — grouped by area. Select any subject for its overview, exam format, delivery mode, structure and 2027 date.",
    categories: {
      "math-cs": "Mathematics & Computer Science",
      sciences: "Sciences",
      english: "English",
      "history-social": "History & Social Sciences",
      arts: "Arts",
      business: "Business & Finance",
    },
    formatLabels: {
      "mcq-frq": "Multiple-choice & free-response",
      "mcq-create": "Multiple-choice & performance task",
      "mcq-frq-sight": "Multiple-choice, free-response & sight-singing",
    },
    formatLabel: "Format",
    durationLabel: "Duration",
    tba: "To be announced",
    registerBtn: "Register",
    detailsBtn: "Details",
  },
  majors: {
    heading: "Choose the subjects according to your major",
    subheading: "Not sure which AP exams to take? Pick your intended university major and we'll suggest the AP subjects that fit.",
    prompt: "Select your major",
    hint: "Select a major above to see the recommended AP subjects.",
    resultLabel: "Recommended AP subjects",
    labels: {
      engineering: "Engineering",
      "computer-science": "Computer Science & IT",
      "business-economics": "Business, Economics & Finance",
      "medicine-life-sciences": "Medicine & Life Sciences",
      "natural-sciences": "Natural Sciences & Physics",
      mathematics: "Mathematics & Data Science",
      "humanities-law": "Humanities & Law",
      "social-sciences": "Social Sciences",
      arts: "Arts & Design",
      environmental: "Environmental Studies",
    },
  },
  why: {
    heading: "Why sit your AP exams here",
    subheading: "A trusted local centre with the support you need to do your best.",
    items: [
      { title: "Free access to AP Classroom", body: "Registered candidates get official College Board resources — instructional videos, progress checks, practice questions and more." },
      { title: "Support through registration", body: "Our team helps with registration, AP Classroom access, exam-day requirements and key College Board deadlines." },
      { title: "Local test centre", body: "Sit official AP exams in Samarkand — save the cost and stress of travelling abroad." },
      { title: "27 subjects", body: "From Calculus and Physics to Economics, History and the Arts — a wide catalog to choose from." },
      { title: "Guided registration", body: "Our team walks you through subject choice, deadlines and exam-day logistics." },
      { title: "Experienced staff", body: "Innovative Centre has years of experience running international exams and supporting students." },
      { title: "Clear schedule", body: "Know your exact exam dates in advance for the May 2027 administration." },
      { title: "University-ready", body: "AP scores strengthen applications and can earn credit at universities worldwide." },
    ],
  },
  process: {
    heading: "How to register",
    subheading: "Three simple steps to secure your seat.",
    steps: [
      { title: "1 · Choose subjects", body: "Browse the catalog and pick the AP subjects you want to sit." },
      { title: "2 · Message us on Telegram", body: "Tap Register to reach our team on Telegram with your subject choices." },
      { title: "3 · Confirm & prepare", body: "We confirm your registration, fees and exam dates so you can focus on studying." },
    ],
  },
  dates: {
    heading: "AP exam dates",
    subheading: "The 2027 AP exams take place over two weeks in May.",
    window: "May 3–14, 2027",
    colDate: "Date",
    colMorning: "Morning (8 a.m.)",
    colAfternoon: "Afternoon (12 p.m.)",
    weekdays: { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri" },
    note: "Only the subjects offered at Innovative Centre are shown. Dates and times follow the official College Board schedule and may be updated.",
    deadlinesHeading: "Registration deadlines",
    standardLabel: "Standard registration",
    standardDate: "November 13, 2026",
    lateLabel: "Late registration",
    lateDate: "March 12, 2027",
    openStatus: "Open now",
    closedStatus: "Closed",
  },
  faq: {
    heading: "Frequently asked questions",
    subheading: "Everything you need to know before registering.",
    items: [
      { q: "Who can take AP exams?", a: "Any motivated student can register — you do not need to have taken an AP course at a specific school to sit the exam at our centre." },
      { q: "How do I register?", a: "Tap any Register button to message our team on Telegram. We'll guide you through subject choice, fees and deadlines." },
      { q: "When are the exams?", a: "AP exams are held once a year in May. The 2027 administration runs May 3–14, 2027." },
      { q: "How are AP exams scored?", a: "Each exam is scored from 1 to 5. A 3 is generally considered passing, and scores of 4–5 can earn university credit." },
      { q: "Which subjects can I take here?", a: "Innovative Centre offers 27 AP subjects across mathematics, sciences, English, social sciences, the arts and business — see the full list above." },
      { q: "Do AP scores help with university?", a: "Yes. Thousands of universities worldwide accept AP scores for admission strength, course credit or advanced placement." },
    ],
  },
  cta: {
    heading: "Ready to register for your AP exams?",
    body: "Message our team on Telegram and we'll help you choose subjects and secure your seat.",
    button: "Register via Telegram",
  },
  venue: {
    heading: "Test venue",
    city: "Samarkand",
    address: "Gagarin street 95A, Samarkand city, Uzbekistan",
    centreLine: "Innovative Centre (788001) administers AP Exams exclusively in Samarkand and offers 27 AP subjects.",
    directions: "Open in Google Maps",
  },
  footer: {
    tagline: "Take your AP exams at Innovative Centre — Advanced Placement in Samarkand, Uzbekistan.",
    linksHeading: "Explore",
    contactHeading: "Contact",
    venueHeading: "Test venue",
    rights: "All rights reserved.",
  },
  subjectPage: {
    back: "All subjects",
    overview: "Overview",
    keyFacts: "Key facts",
    formatLabel: "Exam format",
    deliveryLabel: "Exam delivery",
    deliveryLabels: {
      "fully-digital": "Fully digital",
      hybrid: "Hybrid digital",
    },
    deliveryDescs: {
      "fully-digital": "Multiple-choice and free-response are both completed in the College Board Bluebook app.",
      hybrid: "Multiple-choice is answered in the Bluebook app; free-response is handwritten on paper.",
    },
    durationLabel: "Exam duration",
    categoryLabel: "Subject area",
    examDateLabel: "2027 exam date",
    official: "Official College Board page",
    registerCta: "Register via Telegram",
    registerNote: "Tap to message our team and register for this exam.",
    related: "Related subjects",
    notScheduled: "See the exam-dates schedule",
    examComponents: "Exam components",
    componentQuestions: "questions",
    componentQuestion: "question",
    componentScore: "of Score",
    componentNote: "Structure follows the official College Board format and may be updated — see the College Board page for the latest details.",
    componentLabels: {
      mcq: "Multiple Choice",
      saq: "Short Answer",
      frq: "Free Response",
      dbq: "Document-Based Question",
      leq: "Long Essay",
      create: "Create Performance Task",
      essays: "Free Response (essays)",
      project: "Business Canvas Project question",
    },
    whyTake: "Why take this exam",
    recommendedFor: "Recommended for these majors",
    recommendedForNone: "A useful elective for a broad range of majors.",
    prepHeading: "How you'll prepare",
    prepBody: "Registered candidates get free access to AP Classroom — official College Board instructional videos, progress checks and practice questions — plus our team's support through registration and exam day.",
    atAGlance: "At a glance",
  },
};

const ru: Dictionary = {
  meta: {
    title: "Экзамены AP в Innovative Centre — Advanced Placement в Узбекистане",
    description: "Сдавайте экзамены AP от College Board в Самарканде. 27 предметов AP, форматы экзаменов и расписание на май 2027 года. Регистрация через Telegram.",
    subjectSuffix: "Экзамены AP в Innovative Centre",
  },
  nav: {
    subjects: "Предметы",
    about: "Об AP",
    dates: "Даты экзаменов",
    faq: "Вопросы",
    contact: "Контакты",
    register: "Регистрация",
  },
  hero: {
    title: "Сдавайте экзамены AP в Innovative Centre",
    subtitle: "Официальные экзамены College Board в Самарканде, 3–14 мая 2027. 27 предметов, регистрация в Telegram.",
    ctaRegister: "Регистрация через Telegram",
    ctaExplore: "Выбрать предмет",
  },
  heroBoard: {
    standardIn: "До конца стандартной регистрации", lateIn: "До конца поздней регистрации",
    closed: "Регистрация на май 2027 закрыта", deadline: "Срок:",
    units: ["дни", "часы", "мин", "сек"],
    board: "Расписание экзаменов 2027", all: "Все 27 предметов", pause: "Остановить расписание", play: "Запустить расписание", page: "Страница расписания",
  },
  about: {
    heading: "Что такое экзамены AP?",
    lead:
      "Advanced Placement (AP) — это программа College Board с курсами и экзаменами вузовского уровня, признаваемая университетами по всему миру.",
    body: [
      "Экзамены AP позволяют школьникам показать достижения вузовского уровня. Каждый экзамен оценивается от 1 до 5, а высокие баллы могут дать зачёт или продвинутое зачисление в тысячах университетов США и других стран.",
      "В Innovative Centre вы можете зарегистрироваться и сдать экзамены AP на месте — без поездок за границу. Выберите предмет ниже, чтобы увидеть его содержание, формат экзамена и дату в майской сессии 2027 года.",
    ],
    points: [
      { title: "Вузовский уровень", body: "Курсы AP соответствуют вводным университетским курсам и уважаются приёмными комиссиями." },
      { title: "Оценка от 1 до 5", body: "Балл 3 и выше обычно считается проходным; многие вузы дают зачёт за 4–5." },
      { title: "Признание в мире", body: "Тысячи университетов в 60+ странах принимают баллы AP для зачёта или зачисления." },
    ],
  },
  subjects: {
    heading: "Предметы AP в Innovative Centre",
    subheading:
      "Все 27 предметов AP, на которые можно зарегистрироваться и сдать в Самарканде — по направлениям. Выберите предмет, чтобы увидеть обзор, формат, способ проведения, структуру и дату экзамена 2027.",
    categories: {
      "math-cs": "Математика и информатика",
      sciences: "Естественные науки",
      english: "Английский язык",
      "history-social": "История и общественные науки",
      arts: "Искусство",
      business: "Бизнес и финансы",
    },
    formatLabels: {
      "mcq-frq": "Тесты и развёрнутые ответы",
      "mcq-create": "Тесты и практическое задание",
      "mcq-frq-sight": "Тесты, развёрнутые ответы и сольфеджио",
    },
    formatLabel: "Формат",
    durationLabel: "Длительность",
    tba: "Будет объявлено",
    registerBtn: "Регистрация",
    detailsBtn: "Подробнее",
  },
  majors: {
    heading: "Выберите предметы по вашей специальности",
    subheading: "Не знаете, какие экзамены AP сдавать? Выберите будущую университетскую специальность — мы подскажем подходящие предметы AP.",
    prompt: "Выберите специальность",
    hint: "Выберите специальность выше, чтобы увидеть рекомендуемые предметы AP.",
    resultLabel: "Рекомендуемые предметы AP",
    labels: {
      engineering: "Инженерия",
      "computer-science": "Информатика и IT",
      "business-economics": "Бизнес, экономика и финансы",
      "medicine-life-sciences": "Медицина и науки о жизни",
      "natural-sciences": "Естественные науки и физика",
      mathematics: "Математика и Data Science",
      "humanities-law": "Гуманитарные науки и право",
      "social-sciences": "Общественные науки",
      arts: "Искусство и дизайн",
      environmental: "Экология и окружающая среда",
    },
  },
  why: {
    heading: "Почему стоит сдавать AP здесь",
    subheading: "Надёжный местный центр и поддержка, чтобы показать лучший результат.",
    items: [
      { title: "Бесплатный доступ к AP Classroom", body: "Зарегистрированные кандидаты получают официальные ресурсы College Board — обучающие видео, progress checks, практические вопросы и другое." },
      { title: "Поддержка при регистрации", body: "Наша команда помогает с регистрацией, доступом к AP Classroom, требованиями к дню экзамена и важными сроками College Board." },
      { title: "Местный центр", body: "Сдавайте официальные экзамены AP в Самарканде — без затрат и стресса поездок за границу." },
      { title: "27 предметов", body: "От матанализа и физики до экономики, истории и искусства — широкий выбор." },
      { title: "Помощь с регистрацией", body: "Наша команда поможет с выбором предметов, сроками и организацией в день экзамена." },
      { title: "Опытный персонал", body: "У Innovative Centre многолетний опыт проведения международных экзаменов." },
      { title: "Чёткое расписание", body: "Знайте точные даты экзаменов майской сессии 2027 года заранее." },
      { title: "Готовность к вузу", body: "Баллы AP усиливают заявки и могут дать зачёт в университетах по всему миру." },
    ],
  },
  process: {
    heading: "Как зарегистрироваться",
    subheading: "Три простых шага, чтобы занять место.",
    steps: [
      { title: "1 · Выберите предметы", body: "Просмотрите каталог и выберите нужные предметы AP." },
      { title: "2 · Напишите нам в Telegram", body: "Нажмите «Регистрация», чтобы связаться с нашей командой в Telegram." },
      { title: "3 · Подтверждение и подготовка", body: "Мы подтвердим регистрацию, оплату и даты, чтобы вы могли готовиться." },
    ],
  },
  dates: {
    heading: "Даты экзаменов AP",
    subheading: "Экзамены AP 2027 года проходят в течение двух недель в мае.",
    window: "3–14 мая 2027",
    colDate: "Дата",
    colMorning: "Утро (8:00)",
    colAfternoon: "День (12:00)",
    weekdays: { mon: "Пн", tue: "Вт", wed: "Ср", thu: "Чт", fri: "Пт" },
    note: "Показаны только предметы, доступные в Innovative Centre. Даты и время соответствуют официальному расписанию College Board и могут обновляться.",
    deadlinesHeading: "Сроки регистрации",
    standardLabel: "Стандартная регистрация",
    standardDate: "13 ноября 2026",
    lateLabel: "Поздняя регистрация",
    lateDate: "12 марта 2027",
    openStatus: "Открыта",
    closedStatus: "Закрыта",
  },
  faq: {
    heading: "Частые вопросы",
    subheading: "Всё, что нужно знать перед регистрацией.",
    items: [
      { q: "Кто может сдавать AP?", a: "Зарегистрироваться может любой мотивированный ученик — необязательно проходить курс AP в конкретной школе, чтобы сдать экзамен в нашем центре." },
      { q: "Как зарегистрироваться?", a: "Нажмите любую кнопку «Регистрация», чтобы написать нашей команде в Telegram. Мы поможем с выбором предметов, оплатой и сроками." },
      { q: "Когда экзамены?", a: "Экзамены AP проходят раз в год в мае. Сессия 2027 года — с 3 по 14 мая 2027." },
      { q: "Как оцениваются экзамены?", a: "Каждый экзамен оценивается от 1 до 5. Балл 3 обычно считается проходным, а 4–5 могут дать вузовский зачёт." },
      { q: "Какие предметы доступны здесь?", a: "Innovative Centre предлагает 27 предметов AP: математика, науки, английский, общественные науки, искусство и бизнес — полный список выше." },
      { q: "Помогают ли баллы AP при поступлении?", a: "Да. Тысячи университетов принимают баллы AP для усиления заявки, зачёта курсов или продвинутого зачисления." },
    ],
  },
  cta: {
    heading: "Готовы зарегистрироваться на экзамены AP?",
    body: "Напишите нашей команде в Telegram — поможем выбрать предметы и занять место.",
    button: "Регистрация через Telegram",
  },
  venue: {
    heading: "Место проведения",
    city: "Самарканд",
    address: "улица Гагарина 95A, город Самарканд, Узбекистан",
    centreLine: "Innovative Centre (788001) проводит экзамены AP исключительно в Самарканде и предлагает 27 предметов AP.",
    directions: "Открыть в Google Maps",
  },
  footer: {
    tagline: "Сдавайте экзамены AP в Innovative Centre — Advanced Placement в Самарканде, Узбекистан.",
    linksHeading: "Разделы",
    contactHeading: "Контакты",
    venueHeading: "Место проведения",
    rights: "Все права защищены.",
  },
  subjectPage: {
    back: "Все предметы",
    overview: "Обзор",
    keyFacts: "Кратко",
    formatLabel: "Формат экзамена",
    deliveryLabel: "Формат проведения",
    deliveryLabels: {
      "fully-digital": "Полностью цифровой",
      hybrid: "Гибридный",
    },
    deliveryDescs: {
      "fully-digital": "И тесты, и развёрнутые ответы выполняются в приложении College Board Bluebook.",
      hybrid: "Тесты выполняются в приложении Bluebook, а развёрнутые ответы пишутся от руки на бумаге.",
    },
    durationLabel: "Длительность",
    categoryLabel: "Направление",
    examDateLabel: "Дата экзамена 2027",
    official: "Официальная страница College Board",
    registerCta: "Регистрация через Telegram",
    registerNote: "Нажмите, чтобы написать нам и зарегистрироваться на этот экзамен.",
    related: "Похожие предметы",
    notScheduled: "Смотрите расписание экзаменов",
    examComponents: "Структура экзамена",
    componentQuestions: "вопросов",
    componentQuestion: "вопрос",
    componentScore: "от оценки",
    componentNote: "Структура соответствует официальному формату College Board и может обновляться — актуальные детали см. на странице College Board.",
    componentLabels: {
      mcq: "Тестовые вопросы",
      saq: "Краткий ответ",
      frq: "Развёрнутый ответ",
      dbq: "Задание по документам",
      leq: "Эссе",
      create: "Практическое задание Create",
      essays: "Развёрнутый ответ (эссе)",
      project: "Вопрос по проекту Business Canvas",
    },
    whyTake: "Зачем сдавать этот экзамен",
    recommendedFor: "Рекомендуется для этих специальностей",
    recommendedForNone: "Полезный факультатив для широкого круга специальностей.",
    prepHeading: "Как вы будете готовиться",
    prepBody: "Зарегистрированные кандидаты получают бесплатный доступ к AP Classroom — официальные обучающие видео College Board, progress checks и практические вопросы — а также поддержку нашей команды при регистрации и в день экзамена.",
    atAGlance: "Кратко о главном",
  },
};

const uz: Dictionary = {
  meta: {
    title: "Innovative Centre’da AP imtihonlari — O‘zbekistonda Advanced Placement",
    description: "College Board AP imtihonlarini Samarqandda topshiring. 27 ta AP fani, imtihon formatlari va 2027-yil may jadvali. Telegram orqali ro‘yxatdan o‘ting.",
    subjectSuffix: "Innovative Centre’da AP imtihonlari",
  },
  nav: {
    subjects: "Fanlar",
    about: "AP haqida",
    dates: "Imtihon sanalari",
    faq: "Savollar",
    contact: "Aloqa",
    register: "Ro‘yxatdan o‘tish",
  },
  hero: {
    title: "AP imtihonlarini Innovative Centre’da topshiring",
    subtitle: "College Board’ning rasmiy imtihonlari Samarqandda, 2027-yil 3–14-may. 27 ta fan, ro‘yxatdan o‘tish Telegram orqali.",
    ctaRegister: "Telegram orqali ro‘yxatdan o‘tish",
    ctaExplore: "Fanlarni ko‘rish",
  },
  heroBoard: {
    standardIn: "Standart ro‘yxatdan o‘tish tugashiga", lateIn: "Kechiktirilgan ro‘yxatdan o‘tish tugashiga",
    closed: "2027-yil may uchun ro‘yxatdan o‘tish yopilgan", deadline: "Muddat:",
    units: ["kun", "soat", "daqiqa", "soniya"],
    board: "2027 imtihonlar jadvali", all: "Barcha 27 ta fan", pause: "Jadvalni to‘xtatish", play: "Jadvalni davom ettirish", page: "Jadval sahifasi",
  },
  about: {
    heading: "AP imtihonlari nima?",
    lead:
      "Advanced Placement (AP) — College Board’ning universitet darajasidagi kurslar va imtihonlar dasturi bo‘lib, dunyo bo‘ylab universitetlar tomonidan tan olinadi.",
    body: [
      "AP imtihonlari o‘quvchilarga universitet darajasidagi bilimini namoyish etish imkonini beradi. Har bir imtihon 1–5 ball bilan baholanadi va yuqori ballar AQSh va boshqa mamlakatlardagi minglab universitetlarda kredit yoki ilg‘or joylashuv beradi.",
      "Innovative Centre’da AP imtihonlariga joyida ro‘yxatdan o‘tishingiz va topshirishingiz mumkin — chet elga borish shart emas. Fan mazmuni, imtihon formati va 2027-yil may sessiyasidagi sanasini ko‘rish uchun quyidan fan tanlang.",
    ],
    points: [
      { title: "Universitet darajasi", body: "AP kurslari kirish universitet kurslariga mos va qabul komissiyalari tomonidan qadrlanadi." },
      { title: "1 dan 5 gacha baho", body: "3 va undan yuqori ball odatda o‘tish balli hisoblanadi; ko‘p universitetlar 4–5 uchun kredit beradi." },
      { title: "Dunyoda tan olingan", body: "60+ mamlakatdagi minglab universitetlar AP ballarini kredit yoki joylashuv uchun qabul qiladi." },
    ],
  },
  subjects: {
    heading: "Innovative Centre’dagi AP fanlari",
    subheading:
      "Samarqandda ro‘yxatdan o‘tib topshirishingiz mumkin bo‘lgan 27 ta AP fani — yo‘nalishlar bo‘yicha. Umumiy ma’lumot, format, o‘tkazish usuli, tuzilma va 2027 sanasini ko‘rish uchun fan tanlang.",
    categories: {
      "math-cs": "Matematika va informatika",
      sciences: "Tabiiy fanlar",
      english: "Ingliz tili",
      "history-social": "Tarix va ijtimoiy fanlar",
      arts: "San’at",
      business: "Biznes va moliya",
    },
    formatLabels: {
      "mcq-frq": "Test va yozma javoblar",
      "mcq-create": "Test va amaliy topshiriq",
      "mcq-frq-sight": "Test, yozma javoblar va sight-singing",
    },
    formatLabel: "Format",
    durationLabel: "Davomiyligi",
    tba: "E’lon qilinadi",
    registerBtn: "Ro‘yxatdan o‘tish",
    detailsBtn: "Batafsil",
  },
  majors: {
    heading: "Mutaxassisligingizga mos fanlarni tanlang",
    subheading: "Qaysi AP imtihonlarini topshirishni bilmayapsizmi? Bo‘lajak universitet mutaxassisligingizni tanlang — sizga mos AP fanlarini tavsiya qilamiz.",
    prompt: "Mutaxassislikni tanlang",
    hint: "Tavsiya etilgan AP fanlarini ko‘rish uchun yuqoridan mutaxassislik tanlang.",
    resultLabel: "Tavsiya etilgan AP fanlari",
    labels: {
      engineering: "Muhandislik",
      "computer-science": "Informatika va IT",
      "business-economics": "Biznes, iqtisodiyot va moliya",
      "medicine-life-sciences": "Tibbiyot va hayot fanlari",
      "natural-sciences": "Tabiiy fanlar va fizika",
      mathematics: "Matematika va Data Science",
      "humanities-law": "Gumanitar fanlar va huquq",
      "social-sciences": "Ijtimoiy fanlar",
      arts: "San’at va dizayn",
      environmental: "Ekologiya va atrof-muhit",
    },
  },
  why: {
    heading: "Nega AP imtihonlarini shu yerda topshirish kerak",
    subheading: "Ishonchli mahalliy markaz va eng yaxshi natija uchun qo‘llab-quvvatlash.",
    items: [
      { title: "AP Classroom’ga bepul kirish", body: "Ro‘yxatdan o‘tgan nomzodlar College Board’ning rasmiy resurslarini oladi — o‘quv videolari, progress checks, amaliy savollar va boshqalar." },
      { title: "Ro‘yxatdan o‘tishda qo‘llab-quvvatlash", body: "Jamoamiz ro‘yxatdan o‘tish, AP Classroom’ga kirish, imtihon kuni talablari va College Board muddatlarida yordam beradi." },
      { title: "Mahalliy markaz", body: "Rasmiy AP imtihonlarini Samarqandda topshiring — chet elga borish xarajati va tashvishisiz." },
      { title: "27 ta fan", body: "Matematik analiz va fizikadan iqtisodiyot, tarix va san’atgacha — keng tanlov." },
      { title: "Ro‘yxatdan o‘tishda yordam", body: "Jamoamiz fan tanlash, muddatlar va imtihon kuni tashkiliy ishlarida yordam beradi." },
      { title: "Tajribali xodimlar", body: "Innovative Centre’da xalqaro imtihonlarni o‘tkazish bo‘yicha ko‘p yillik tajriba bor." },
      { title: "Aniq jadval", body: "2027-yil may sessiyasidagi aniq imtihon sanalarini oldindan biling." },
      { title: "Universitetga tayyor", body: "AP ballari arizani kuchaytiradi va dunyo universitetlarida kredit berishi mumkin." },
    ],
  },
  process: {
    heading: "Qanday ro‘yxatdan o‘tish kerak",
    subheading: "O‘rningizni band qilish uchun uch oddiy qadam.",
    steps: [
      { title: "1 · Fanlarni tanlang", body: "Katalogni ko‘rib chiqing va topshirmoqchi bo‘lgan AP fanlarini tanlang." },
      { title: "2 · Telegram’da yozing", body: "Ro‘yxatdan o‘tish tugmasini bosib, fan tanlovlaringiz bilan jamoamizga Telegram’da murojaat qiling." },
      { title: "3 · Tasdiqlash va tayyorgarlik", body: "Ro‘yxat, to‘lov va sanalarni tasdiqlaymiz — siz tayyorgarlikka e’tibor bering." },
    ],
  },
  dates: {
    heading: "AP imtihon sanalari",
    subheading: "2027-yilgi AP imtihonlari may oyida ikki hafta davomida o‘tkaziladi.",
    window: "2027-yil 3–14-may",
    colDate: "Sana",
    colMorning: "Ertalab (8:00)",
    colAfternoon: "Tushdan keyin (12:00)",
    weekdays: { mon: "Dush", tue: "Sesh", wed: "Chor", thu: "Pay", fri: "Jum" },
    note: "Faqat Innovative Centre’da taklif etiladigan fanlar ko‘rsatilgan. Sanalar va vaqtlar College Board’ning rasmiy jadvaliga muvofiq va yangilanishi mumkin.",
    deadlinesHeading: "Ro‘yxatdan o‘tish muddatlari",
    standardLabel: "Standart ro‘yxatdan o‘tish",
    standardDate: "2026-yil 13-noyabr",
    lateLabel: "Kechiktirilgan ro‘yxatdan o‘tish",
    lateDate: "2027-yil 12-mart",
    openStatus: "Ochiq",
    closedStatus: "Yopilgan",
  },
  faq: {
    heading: "Ko‘p beriladigan savollar",
    subheading: "Ro‘yxatdan o‘tishdan oldin bilishingiz kerak bo‘lgan hamma narsa.",
    items: [
      { q: "AP imtihonlarini kim topshira oladi?", a: "Har qanday tirishqoq o‘quvchi ro‘yxatdan o‘ta oladi — markazimizda imtihon topshirish uchun muayyan maktabda AP kursini o‘tish shart emas." },
      { q: "Qanday ro‘yxatdan o‘taman?", a: "Istalgan “Ro‘yxatdan o‘tish” tugmasini bosib, jamoamizga Telegram’da yozing. Fan tanlash, to‘lov va muddatlarda yordam beramiz." },
      { q: "Imtihonlar qachon?", a: "AP imtihonlari yiliga bir marta may oyida bo‘ladi. 2027-yilgi sessiya 3–14-may kunlari o‘tadi." },
      { q: "AP imtihonlari qanday baholanadi?", a: "Har bir imtihon 1 dan 5 gacha baholanadi. 3 odatda o‘tish balli, 4–5 esa universitet krediti berishi mumkin." },
      { q: "Bu yerda qaysi fanlarni topshirsam bo‘ladi?", a: "Innovative Centre 27 ta AP fanini taklif etadi: matematika, tabiiy fanlar, ingliz tili, ijtimoiy fanlar, san’at va biznes — to‘liq ro‘yxat yuqorida." },
      { q: "AP ballari universitetga yordam beradimi?", a: "Ha. Dunyo bo‘ylab minglab universitetlar AP ballarini ariza kuchi, kurs krediti yoki ilg‘or joylashuv uchun qabul qiladi." },
    ],
  },
  cta: {
    heading: "AP imtihonlariga ro‘yxatdan o‘tishga tayyormisiz?",
    body: "Jamoamizga Telegram’da yozing — fan tanlash va o‘rin band qilishda yordam beramiz.",
    button: "Telegram orqali ro‘yxatdan o‘tish",
  },
  venue: {
    heading: "Imtihon manzili",
    city: "Samarqand",
    address: "Gagarin ko‘chasi 95A, Samarqand shahri, O‘zbekiston",
    centreLine: "Innovative Centre (788001) AP imtihonlarini faqat Samarqandda o‘tkazadi va 27 ta AP fanini taklif etadi.",
    directions: "Google Maps’da ochish",
  },
  footer: {
    tagline: "AP imtihonlaringizni Innovative Centre’da topshiring — Samarqand, O‘zbekistonda Advanced Placement.",
    linksHeading: "Bo‘limlar",
    contactHeading: "Aloqa",
    venueHeading: "Imtihon manzili",
    rights: "Barcha huquqlar himoyalangan.",
  },
  subjectPage: {
    back: "Barcha fanlar",
    overview: "Umumiy ma’lumot",
    keyFacts: "Asosiy ma’lumot",
    formatLabel: "Imtihon formati",
    deliveryLabel: "O‘tkazish formati",
    deliveryLabels: {
      "fully-digital": "To‘liq raqamli",
      hybrid: "Gibrid",
    },
    deliveryDescs: {
      "fully-digital": "Test va yozma javoblarning ikkalasi ham College Board Bluebook ilovasida bajariladi.",
      hybrid: "Test Bluebook ilovasida bajariladi, yozma javoblar esa qog‘ozda qo‘lda yoziladi.",
    },
    durationLabel: "Davomiyligi",
    categoryLabel: "Yo‘nalish",
    examDateLabel: "2027 imtihon sanasi",
    official: "College Board rasmiy sahifasi",
    registerCta: "Telegram orqali ro‘yxatdan o‘tish",
    registerNote: "Bu imtihonga ro‘yxatdan o‘tish uchun bosing.",
    related: "Tegishli fanlar",
    notScheduled: "Imtihon sanalari jadvalini ko‘ring",
    examComponents: "Imtihon tuzilishi",
    componentQuestions: "savol",
    componentQuestion: "savol",
    componentScore: "balldan",
    componentNote: "Tuzilma College Board’ning rasmiy formatiga mos va yangilanishi mumkin — eng so‘nggi ma’lumot uchun College Board sahifasini ko‘ring.",
    componentLabels: {
      mcq: "Test savollari",
      saq: "Qisqa javob",
      frq: "Yozma javob",
      dbq: "Hujjatga asoslangan savol",
      leq: "Insho",
      create: "Create amaliy topshirig‘i",
      essays: "Yozma javob (insholar)",
      project: "Business Canvas loyihasi bo‘yicha savol",
    },
    whyTake: "Nega bu imtihonni topshirish kerak",
    recommendedFor: "Ushbu mutaxassisliklar uchun tavsiya etiladi",
    recommendedForNone: "Ko‘plab mutaxassisliklar uchun foydali tanlov fani.",
    prepHeading: "Qanday tayyorlanasiz",
    prepBody: "Ro‘yxatdan o‘tgan nomzodlar AP Classroom’ga bepul kirish oladi — College Board’ning rasmiy o‘quv videolari, progress checks va amaliy savollari — hamda ro‘yxatdan o‘tish va imtihon kunida jamoamiz yordami.",
    atAGlance: "Qisqacha",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { uz, ru, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
