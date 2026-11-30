/* Content model for Asghari Seekho Deen.
   Every screen reads from here so the copy stays consistent and editable. */

export const BRAND = {
  name: "اصغری سیکھو دین",
  latin: "Asghari Seekho Deen",
  bundle: "com.asghariseekhodeen.app",
  version: "1.0.0",
  tagline: "علمِ دین، ٹھہراؤ اور وضاحت کے ساتھ",
  dedication: "ایصالِ ثواب — مرحوم حاجی غلام اصغر، محمد دلشاد اور محمد سجاد کے لیے صدقۂ جاریہ",
  dedicationLatin: "Iysal-e-Sawab for late Haji Ghulam Asghar, Muhammad Dilshad and Muhammad Sajjad",
  /* The memorial shown at the end of the learning screens. Names, dates and
     the prayer are exactly as provided by the family. */
  memorial: {
    title: "ایصالِ ثواب",
    latin: "Iysal-e-Sawab",
    people: [
      { name: "مرحوم حاجی غلام اصغر", detail: "وفات 2010ء" },
      { name: "محمد دلشاد ولد غلام اصغر", detail: "وفات 2021ء · عمر 20 سال" },
      { name: "محمد سجاد ولد عبدالعزیز", detail: "" }
    ],
    dua: "اللہ تعالیٰ تمام مرحومین کی مغفرت فرمائے، ان کے درجات بلند فرمائے اور انہیں جنت الفردوس میں اعلیٰ مقام عطا فرمائے۔ آمین۔"
  }
};

export const T = {
  ur: { home: "ہوم", quran: "قرآن", salah: "نماز", quiz: "مشق", settings: "پروفائل", back: "واپس", next: "آگے بڑھیں" },
  en: { home: "Home", quran: "Quran", salah: "Salah", quiz: "Practice", settings: "Profile", back: "Back", next: "Continue" },
  ar: { home: "الرئيسية", quran: "القرآن", salah: "الصلاة", quiz: "التدريب", settings: "الملف", back: "رجوع", next: "متابعة" },
  sr: { home: "گھر", quran: "قرآن", salah: "نماز", quiz: "مشق", settings: "پروفائل", back: "واپس", next: "اڳّاں" }
};

export const NAV = [
  { id: "home", route: "/home", icon: "home" },
  { id: "quran", route: "/quran", icon: "quran" },
  { id: "salah", route: "/salah", icon: "mosque" },
  { id: "quiz", route: "/quiz-interactive", icon: "quiz" },
  { id: "settings", route: "/settings", icon: "gear" }
];

export const LANGUAGES = [
  { id: "ur", name: "اردو", latin: "Urdu", sample: "علمِ دین آسان انداز میں سیکھیں", mark: "ا" },
  { id: "en", name: "English", latin: "English", sample: "Learn the deen, step by step", mark: "A" },
  { id: "ar", name: "العربية", latin: "Arabic", sample: "تعلّم أمور الدين بسهولة", mark: "ع" },
  { id: "sr", name: "سرائیکی", latin: "Saraiki", sample: "دین سوکھے انداز نال سکھو", mark: "س" }
];

import { salahStepsFor, SALAH_BY_FIQH } from "./salah-fiqh.js";

export const FIQH = [
  {
    id: "hanafi",
    name: "حنفی",
    latin: "Hanafi",
    note: "امام ابو حنیفہؒ کے مسلک کے مطابق وضو، نماز اور روزے کے مسائل۔",
    tags: ["ہاتھ ناف کے نیچے", "رفع یدین محدود", "وتر واجب"]
  },
  {
    id: "ahle-hadith",
    name: "اہلِ حدیث",
    latin: "Ahl-e-Hadith",
    note: "حدیثِ نبویﷺ کی روایت کے مطابق نماز کے ارکان و تفصیلات۔",
    tags: ["ہاتھ سینے پر", "ہر رکعت میں فاتحہ", "رفع یدین"]
  },
  {
    id: "jafari",
    name: "جعفری",
    latin: "Ja'fari",
    note: "فقہِ جعفری کے مطابق وضو، اذان اور نماز کی تفصیلات۔",
    tags: ["ہاتھ سینے پر", "قنوت", "وضو میں مسح"]
  }
];

export const SURAHS = [
  {
    id: "fatiha",
    no: 1,
    offset: 1,
    name: "سورۃ الفاتحہ",
    latin: "Al-Fatiha",
    meaning: "ام الکتاب",
    place: "مکی",
    ayahs: [
      {
        n: 1,
        parts: [{ t: "بِسْمِ اللَّهِ " }, { t: "الرَّحْمَٰنِ", r: "madd" }, { t: " " }, { t: "الرَّحِيمِ", r: "madd" }],
        urdu: "اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔"
      },
      {
        n: 2,
        parts: [{ t: "الْحَمْدُ لِلَّهِ رَبِّ " }, { t: "الْعَالَمِينَ", r: "madd" }],
        urdu: "سب تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے۔"
      },
      {
        n: 3,
        parts: [{ t: "الرَّحْمَٰنِ", r: "madd" }, { t: " " }, { t: "الرَّحِيمِ", r: "madd" }],
        urdu: "بڑا مہربان نہایت رحم والا۔"
      },
      {
        n: 4,
        parts: [{ t: "مَالِكِ يَوْمِ الدِّينِ" }],
        urdu: "روزِ جزا کا مالک۔"
      },
      {
        n: 5,
        parts: [{ t: "إِيَّاكَ", r: "madd" }, { t: " نَعْبُدُ " }, { t: "وَإِيَّاكَ", r: "madd" }, { t: " نَسْتَعِينُ" }],
        urdu: "ہم صرف تیری ہی عبادت کرتے ہیں اور صرف تجھ ہی سے مدد مانگتے ہیں۔"
      },
      {
        n: 6,
        parts: [{ t: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ" }],
        urdu: "ہمیں سیدھا راستہ دکھا۔"
      },
      {
        n: 7,
        parts: [
          { t: "صِرَاطَ الَّذِينَ " },
          { t: "أَنْعَمْتَ", r: "ghunnah" },
          { t: " عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا " },
          { t: "الضَّالِّينَ", r: "madd" }
        ],
        urdu: "اُن لوگوں کا راستہ جن پر تو نے انعام کیا، نہ اُن کا جن پر غضب ہوا اور نہ گمراہوں کا۔"
      }
    ]
  },
  {
    id: "ikhlas",
    no: 112,
    offset: 6222,
    name: "سورۃ الاخلاص",
    latin: "Al-Ikhlas",
    meaning: "توحید",
    place: "مکی",
    ayahs: [
      { n: 1, parts: [{ t: "قُلْ هُوَ اللَّهُ " }, { t: "أَحَدٌ", r: "qalqalah" }], urdu: "کہہ دو وہ اللہ ایک ہے۔" },
      { n: 2, parts: [{ t: "اللَّهُ الصَّمَدُ" }], urdu: "اللہ بے نیاز ہے۔" },
      { n: 3, parts: [{ t: "لَمْ يَلِدْ وَلَمْ يُولَدْ" }], urdu: "نہ اس کی کوئی اولاد ہے نہ وہ کسی سے پیدا ہوا۔" },
      { n: 4, parts: [{ t: "وَلَمْ يَكُن لَّهُ كُفُوًا " }, { t: "أَحَدٌ", r: "qalqalah" }], urdu: "اور اس کے برابر کوئی نہیں۔" }
    ]
  },
  {
    id: "falaq",
    no: 113,
    offset: 6226,
    name: "سورۃ الفلق",
    latin: "Al-Falaq",
    meaning: "صبح",
    place: "مکی",
    ayahs: [
      { n: 1, parts: [{ t: "قُلْ أَعُوذُ بِرَبِّ " }, { t: "الْفَلَقِ", r: "qalqalah" }], urdu: "کہہ دو میں صبح کے رب کی پناہ مانگتا ہوں۔" },
      { n: 2, parts: [{ t: "مِن شَرِّ مَا " }, { t: "خَلَقَ", r: "qalqalah" }], urdu: "ہر اُس چیز کے شر سے جو اُس نے پیدا کی۔" },
      { n: 3, parts: [{ t: "وَمِن شَرِّ غَاسِقٍ إِذَا " }, { t: "وَقَبَ", r: "qalqalah" }], urdu: "اور اندھیری رات کے شر سے جب وہ چھا جائے۔" },
      { n: 4, parts: [{ t: "وَمِن شَرِّ النَّفَّاثَاتِ فِي " }, { t: "الْعُقَدِ", r: "qalqalah" }], urdu: "اور گرہوں میں پھونکنے والیوں کے شر سے۔" },
      { n: 5, parts: [{ t: "وَمِن شَرِّ حَاسِدٍ إِذَا " }, { t: "حَسَدَ", r: "qalqalah" }], urdu: "اور حسد کرنے والے کے شر سے جب وہ حسد کرے۔" }
    ]
  },
  {
    id: "nas",
    no: 114,
    offset: 6231,
    name: "سورۃ الناس",
    latin: "An-Nas",
    meaning: "لوگ",
    place: "مکی",
    ayahs: [
      { n: 1, parts: [{ t: "قُلْ أَعُوذُ بِرَبِّ " }, { t: "النَّاسِ", r: "ghunnah" }], urdu: "کہہ دو میں لوگوں کے رب کی پناہ مانگتا ہوں۔" },
      { n: 2, parts: [{ t: "مَلِكِ " }, { t: "النَّاسِ", r: "ghunnah" }], urdu: "لوگوں کے بادشاہ کی۔" },
      { n: 3, parts: [{ t: "إِلَٰهِ " }, { t: "النَّاسِ", r: "ghunnah" }], urdu: "لوگوں کے معبود کی۔" },
      { n: 4, parts: [{ t: "مِن شَرِّ الْوَسْوَاسِ " }, { t: "الْخَنَّاسِ", r: "ghunnah" }], urdu: "دھوکے باز شیطان کے شر سے۔" },
      { n: 5, parts: [{ t: "الَّذِي يُوَسْوِسُ فِي صُدُورِ " }, { t: "النَّاسِ", r: "ghunnah" }], urdu: "جو لوگوں کے سینوں میں وسوسے ڈالتا ہے۔" },
      { n: 6, parts: [{ t: "مِنَ " }, { t: "الْجِنَّةِ", r: "ghunnah" }, { t: " وَ" }, { t: "النَّاسِ", r: "ghunnah" }], urdu: "جنوں میں سے اور انسانوں میں سے۔" }
    ]
  }
];

/* Ayah translations for every reader language except Urdu, which lives on each ayah. */
export const AYAH_TRANSLATIONS = {
  "fatiha:1": {
    en: "In the name of Allah, the Most Gracious, the Most Merciful.",
    ar: "أبدأ باسم الله، الرحمن الرحيم.",
    sr: "اللہ دے ناں نال جیڑھا ٻہوں مہربان نہایت رحم والا ہے۔"
  },
  "fatiha:2": {
    en: "All praise belongs to Allah, the Lord of all the worlds.",
    ar: "جميع الثناء لله، ربّ العالمين جميعًا.",
    sr: "سبھ تعریفاں اللہ سانگے ہِن جیڑھا سارے جہانیں دا پالن ہار ہے۔"
  },
  "fatiha:3": {
    en: "The Most Gracious, the Most Merciful.",
    ar: "الرحمن الرحيم، ذو الرحمة الواسعة.",
    sr: "ٻہوں مہربان، نہایت رحم والا۔"
  },
  "fatiha:4": {
    en: "Sovereign of the Day of Judgement.",
    ar: "مالك يوم الجزاء والحساب.",
    sr: "روزِ جزا دا مالک۔"
  },
  "fatiha:5": {
    en: "You alone we worship, and You alone we ask for help.",
    ar: "إياك وحدك نعبد، وإياك وحدك نستعين.",
    sr: "اساں صرف تیݙی عبادت کریندے ہیں تے صرف تیݙے کنوں مدد منگدے ہیں۔"
  },
  "fatiha:6": {
    en: "Guide us to the straight path.",
    ar: "اهدنا إلى الطريق المستقيم.",
    sr: "ساکوں سِدھا راہ ݙکھا۔"
  },
  "fatiha:7": {
    en: "The path of those You have blessed, not of those who earned anger, nor of those who went astray.",
    ar: "طريق الذين أنعمت عليهم، لا طريق المغضوب عليهم ولا الضالّين.",
    sr: "اُنہاں لوکیں دا راہ جیڑھیں تے توں انعام کیتا، نہ اُنہاں دا جیڑھیں تے غضب تھیا تے نہ گمراہیں دا۔"
  },
  "ikhlas:1": {
    en: "Say: He is Allah, the One.",
    ar: "قل: هو الله الواحد الأحد.",
    sr: "آکھو: او اللہ ہک اے۔"
  },
  "ikhlas:2": {
    en: "Allah, the Eternal Refuge, free of all needs.",
    ar: "الله الصمد: السيّد الذي تُقصد إليه الحوائج، الغنيّ عن كل شيء.",
    sr: "اللہ بے نیاز اے، ہر شے اُس دی محتاج اے۔"
  },
  "ikhlas:3": {
    en: "He does not beget, nor was He begotten.",
    ar: "لم يلد أحدًا، ولم يلده أحد.",
    sr: "نہ اُس دی کوئی اولاد ہے تے نہ اوہ کہیں کنوں پیدا تھیا۔"
  },
  "ikhlas:4": {
    en: "And there is none equal to Him.",
    ar: "وليس له نظير ولا مثيل.",
    sr: "تے اُس دے برابر کوئی کائنی۔"
  },
  "falaq:1": {
    en: "Say: I seek refuge with the Lord of the daybreak.",
    ar: "قل: أستعيذ بربّ الفلق، وهو الصبح.",
    sr: "آکھو: میں سویر دے رب دی پناہ منگداں۔"
  },
  "falaq:2": {
    en: "From the evil of what He has created.",
    ar: "من شرّ ما خلق من المخلوقات.",
    sr: "ہر اُس شے دے شر کنوں جیڑھی اُس پیدا کیتی۔"
  },
  "falaq:3": {
    en: "And from the evil of the night when it settles in darkness.",
    ar: "ومن شرّ الليل إذا أظلم وأقبل.",
    sr: "تے اندھاری رات دے شر کنوں جدوں اوہ چھا ون٘ڄے۔"
  },
  "falaq:4": {
    en: "And from the evil of those who blow on knots.",
    ar: "ومن شرّ الساحرات اللاتي ينفثن في العقد.",
    sr: "تے گنڈھیں اِچ پھوکݨ والیں دے شر کنوں۔"
  },
  "falaq:5": {
    en: "And from the evil of the envier when he envies.",
    ar: "ومن شرّ الحاسد إذا حسد.",
    sr: "تے حسد کرݨ والے دے شر کنوں جدوں اوہ حسد کرے۔"
  },
  "nas:1": {
    en: "Say: I seek refuge with the Lord of mankind.",
    ar: "قل: أستعيذ بربّ الناس، خالقهم ومالكهم.",
    sr: "آکھو: میں لوکیں دے رب دی پناہ منگداں۔"
  },
  "nas:2": {
    en: "The Sovereign of mankind.",
    ar: "ملك الناس المتصرّف في شؤونهم.",
    sr: "لوکیں دے بادشاہ دی۔"
  },
  "nas:3": {
    en: "The God of mankind.",
    ar: "إله الناس، المعبود بحقّ دون سواه.",
    sr: "لوکیں دے معبود دی۔"
  },
  "nas:4": {
    en: "From the evil of the whisperer who withdraws.",
    ar: "من شرّ الشيطان الموسوس الذي يخنس إذا ذُكر الله.",
    sr: "دھوکے باز شیطان دے شر کنوں جیڑھا پچھاں ہٹدا ہے۔"
  },
  "nas:5": {
    en: "Who whispers into the hearts of people.",
    ar: "الذي يوسوس في صدور الناس.",
    sr: "جیڑھا لوکیں دے سینیاں اِچ وسوسے پاندا ہے۔"
  },
  "nas:6": {
    en: "From among the jinn and mankind.",
    ar: "من الجنّ ومن الناس.",
    sr: "جنّاں اِچوں تے انساناں اِچوں۔"
  }
};

/* Reading-screen labels for every language the app offers. */
export const QURAN_UI = {
  ur: {
    title: "قرآن پاک و تجوید",
    search: "آیت یا اردو ترجمہ تلاش کریں",
    searchAria: "قرآن میں تلاش",
    tag: "بحث",
    surahs: "سورتیں",
    hint: "تجوید کی پہچان — لفظ دبائیں",
    ayah: "آیت",
    ayahUnit: "آیات",
    listen: "تلاوت سنیں",
    play: "چلائیں",
    pause: "وقفہ",
    resume: "جاری رکھیں",
    stop: "بند کریں",
    playing: "تلاوت جاری ہے",
    paused: "تلاوت روکی ہوئی ہے",
    copy: "ترجمہ کاپی کریں",
    practiceTitle: "تجوید کی مشق",
    practiceSub: "آیات کو دبا کر قواعد پہچانیں",
    practiceBtn: "مشق کریں",
    reciter: "تلاوت",
    footnote: "ترجمہ: سادہ مفہوم · تلاوت کا متن مصحف کے مطابق",
    empty: "اس سورت میں یہ لفظ نہیں ملا — دوسرا لفظ آزمائیں۔",
    settings: "ترتیبات"
  },
  en: {
    title: "The Holy Qur'an & Tajweed",
    search: "Search an ayah or its translation",
    searchAria: "Search the Qur'an",
    tag: "Search",
    surahs: "Surahs",
    hint: "Tajweed markers — tap a word",
    ayah: "Ayah",
    ayahUnit: "ayahs",
    listen: "Listen to the recitation",
    play: "Play",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    playing: "Recitation playing",
    paused: "Recitation paused",
    copy: "Copy translation",
    practiceTitle: "Tajweed practice",
    practiceSub: "Tap the ayahs to spot the rules",
    practiceBtn: "Practise",
    reciter: "Recited by",
    footnote: "Translation: simple meaning · Recitation text follows the mushaf",
    empty: "That word is not in this surah — try another word.",
    settings: "Settings"
  },
  ar: {
    title: "القرآن الكريم والتجويد",
    search: "ابحث عن آية أو ترجمتها",
    searchAria: "البحث في القرآن",
    tag: "بحث",
    surahs: "السور",
    hint: "علامات التجويد — اضغط الكلمة",
    ayah: "الآية",
    ayahUnit: "آيات",
    listen: "استمع إلى التلاوة",
    play: "تشغيل",
    pause: "إيقاف مؤقت",
    resume: "متابعة",
    stop: "إيقاف",
    playing: "التلاوة جارية",
    paused: "التلاوة متوقفة مؤقتًا",
    copy: "نسخ الترجمة",
    practiceTitle: "تدريب التجويد",
    practiceSub: "اضغط الآيات لتتعرّف على الأحكام",
    practiceBtn: "تدرّب",
    reciter: "التلاوة",
    footnote: "الترجمة: المعنى الميسّر · نصّ التلاوة حسب المصحف",
    empty: "لم تُوجد هذه الكلمة في هذه السورة — جرّب كلمة أخرى.",
    settings: "الإعدادات"
  },
  sr: {
    title: "قرآن پاک تے تجوید",
    search: "آیت یا سرائیکی ترجمہ ڳولو",
    searchAria: "قرآن اِچ ڳولو",
    tag: "ڳول",
    surahs: "سورتاں",
    hint: "تجوید دی سُنڄاݨ — لفظ دباؤ",
    ayah: "آیت",
    ayahUnit: "آیتاں",
    listen: "تلاوت سُݨو",
    play: "چلاؤ",
    pause: "وقفہ",
    resume: "جاری رکھو",
    stop: "بند کرو",
    playing: "تلاوت جاری اے",
    paused: "تلاوت رُکی ہوئی اے",
    copy: "ترجمہ کاپی کرو",
    practiceTitle: "تجوید دی مشق",
    practiceSub: "آیات دبا کے قاعدے سُنڄاݨو",
    practiceBtn: "مشق کرو",
    reciter: "تلاوت",
    footnote: "ترجمہ: سوکھا مفہوم · تلاوت دا متن مصحف مطابق",
    empty: "ایں سورت اِچ ایہہ لفظ کائنی لبھا — ٻیا لفظ آزماؤ۔",
    settings: "ترتیبات"
  }
};

/* Surah meaning and place, translated per reader language. */
export const SURAH_I18N = {
  fatiha: {
    meaning: { ur: "ام الکتاب", en: "The Opening", ar: "أمّ الكتاب", sr: "ام الکتاب" },
    place: { ur: "مکی", en: "Makkan", ar: "مكية", sr: "مکی" }
  },
  ikhlas: {
    meaning: { ur: "توحید", en: "Oneness of Allah", ar: "التوحيد", sr: "توحید" },
    place: { ur: "مکی", en: "Makkan", ar: "مكية", sr: "مکی" }
  },
  falaq: {
    meaning: { ur: "صبح", en: "The Daybreak", ar: "الصبح", sr: "سویر" },
    place: { ur: "مکی", en: "Makkan", ar: "مكية", sr: "مکی" }
  },
  nas: {
    meaning: { ur: "لوگ", en: "Mankind", ar: "الناس", sr: "لوک" },
    place: { ur: "مکی", en: "Makkan", ar: "مكية", sr: "مکی" }
  }
};

export const TAJWEED = {
  madd: { name: "مد", desc: "آواز کو کھینچ کر پڑھنا — عام طور پر 2 سے 4 حرکت۔" },
  ghunnah: { name: "غنہ", desc: "نون یا میم مشدّد کو ناک سے گونجاتے ہوئے پڑھنا۔" },
  qalqalah: { name: "قلقلہ", desc: "ق، ط، ب، ج، د ساکن پر حرف میں ہلکی گونج پیدا کرنا۔" }
};

/* Wudu learning steps. Hanafi and Ahl-e-Hadith share this sequence; the Jafari
   method (masah of the feet instead of washing them, no ears/neck step) has its
   own ordered list below so the two are never mixed. */
const WUDU_WASH = [
  {
    id: "niyyah",
    icon: "droplet",
    title: "نیت اور بسم اللہ",
    text: "دل میں وضو کی نیت کریں اور »بِسْمِ اللَّهِ« کہیں۔ نیت کا مقام دل ہے، زبان سے الفاظ شرط نہیں۔",
    arabic: "بِسْمِ اللَّهِ"
  },
  {
    id: "hands",
    icon: "hand",
    title: "ہاتھ کلائیوں سمیت دھونا",
    text: "دایاں ہاتھ پہلے، پھر بایاں — ہر ایک تین بار کلائیوں سمیت دھوئیں۔",
    arabic: "اللَّهُمَّ احْفَظْ يَدِي مِنَ الْمَعَاصِي"
  },
  {
    id: "mouth",
    icon: "mouth",
    title: "کلی کرنا",
    text: "تین بار کلی کریں۔ روزہ نہ ہو تو مسواک کرنا سنت ہے۔",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ"
  },
  {
    id: "nose",
    icon: "nose",
    title: "ناک میں پانی ڈالنا",
    text: "تین بار نرمی سے ناک میں پانی چڑھائیں اور صاف کریں۔",
    arabic: "اللَّهُمَّ أَرِحْنِي رِيحَ الْجَنَّةِ"
  },
  {
    id: "face",
    icon: "face",
    title: "چہرہ دھونا",
    text: "پیشانی کے بالوں سے ٹھوڑی تک اور ایک کان سے دوسرے کان تک — تین بار۔",
    arabic: "اللَّهُمَّ بَيِّضْ وَجْهِي يَوْمَ تَبْيَضُّ وُجُوهٌ"
  },
  {
    id: "arms",
    icon: "arm",
    title: "بازو کہنیوں سمیت",
    text: "دایاں بازو پہلے، پھر بایاں — کہنی سمیت تین بار دھوئیں۔",
    arabic: "اللَّهُمَّ أَعْطِنِي كِتَابِي بِيَمِينِي"
  },
  {
    id: "head",
    icon: "head",
    title: "سر کا مسح",
    text: "گیلے ہاتھوں سے پورے سر پر ایک بار مسح کریں — پیشانی سے گدی تک۔",
    arabic: "اللَّهُمَّ حَرِّمْ شَعْرِي وَبَشَرِي عَلَى النَّارِ"
  },
  {
    id: "ears",
    icon: "ear",
    title: "کانوں اور گردن کا مسح",
    text: "شہادت کی انگلیوں سے کانوں کے اندر اور انگوٹھوں سے باہر مسح کریں، گردن پر بھی ہاتھ پھیریں۔",
    arabic: "اللَّهُمَّ اجْعَلْنِي مِنَ الَّذِينَ يَسْتَمِعُونَ الْقَوْلَ"
  },
  {
    id: "feet",
    icon: "feet",
    title: "پاؤں ٹخنوں سمیت",
    text: "دایاں پاؤں پہلے، پھر بایاں — ٹخنوں سمیت تین بار دھوئیں اور انگلیوں کے درمیان خلال کریں۔",
    arabic: "اللَّهُمَّ ثَبِّتْ قَدَمَيَّ عَلَى الصِّرَاطِ"
  }
];

const WUDU_MASAH = [
  {
    id: "niyyah",
    icon: "droplet",
    title: "نیت اور بسم اللہ",
    text: "دل میں وضو کی نیت کریں اور »بِسْمِ اللَّهِ« کہیں۔ نیت کا مقام دل ہے۔",
    arabic: "بِسْمِ اللَّهِ"
  },
  {
    id: "hands",
    icon: "hand",
    title: "ہاتھ کلائیوں سمیت دھونا",
    text: "دونوں ہاتھ کلائیوں سمیت دو بار دھوئیں۔",
    arabic: "اللَّهُمَّ احْفَظْ يَدِي مِنَ الْمَعَاصِي"
  },
  {
    id: "mouth",
    icon: "mouth",
    title: "کلی کرنا",
    text: "تین بار کلی کریں — یہ وضو کی سنت ہے۔",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ"
  },
  {
    id: "nose",
    icon: "nose",
    title: "ناک میں پانی ڈالنا",
    text: "تین بار نرمی سے ناک میں پانی چڑھائیں اور صاف کریں — یہ بھی سنت ہے۔",
    arabic: "اللَّهُمَّ أَرِحْنِي رِيحَ الْجَنَّةِ"
  },
  {
    id: "face",
    icon: "face",
    title: "چہرہ دھونا (فرض)",
    text: "پیشانی کے بالوں سے ٹھوڑی تک اور ایک کان سے دوسرے کان تک دھوئیں۔",
    arabic: "اللَّهُمَّ بَيِّضْ وَجْهِي يَوْمَ تَبْيَضُّ وُجُوهٌ"
  },
  {
    id: "arms",
    icon: "arm",
    title: "بازو کہنیوں سمیت (فرض)",
    text: "دایاں بازو پہلے، پھر بایاں — کہنی سمیت دھوئیں۔",
    arabic: "اللَّهُمَّ أَعْطِنِي كِتَابِي بِيَمِينِي"
  },
  {
    id: "head",
    icon: "head",
    title: "سر کا مسح (فرض)",
    text: "گیلے ہاتھ سے سر کے اگلے حصے پر مسح کریں۔",
    arabic: "اللَّهُمَّ حَرِّمْ شَعْرِي وَبَشَرِي عَلَى النَّارِ"
  },
  {
    id: "feet",
    icon: "feet",
    title: "پاؤں کا مسح (فرض)",
    text: "باقی گیلی ہتھیلی سے دایاں پاؤں، پھر بایاں پاؤں — ٹخنوں تک مسح کریں۔",
    arabic: "اللَّهُمَّ ثَبِّتْ قَدَمَيَّ عَلَى الصِّرَاطِ"
  }
];

export const WUDU_STEPS = WUDU_WASH;
export const WUDU_BY_FIQH = {
  hanafi: WUDU_WASH,
  "ahle-hadith": WUDU_WASH,
  jafari: WUDU_MASAH
};

export function wuduSteps(fiqh) {
  return WUDU_BY_FIQH[fiqh] || WUDU_STEPS;
}

export const WUDU_DUA = {
  arabic: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
  urdu: "میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور محمدﷺ اُس کے بندے اور رسول ہیں۔"
};

/* Complete text of the surahs recited inside a prayer, taken from the mushaf
   data above, so a lesson can never fall back to a shortened surah. */
const surahText = (id) => (SURAHS.find(x => x.id === id) || { ayahs: [] }).ayahs
  .map(a => a.parts.map(p => p.t).join("").trim())
  .join(" ");

export const SALAH_STEPS = [
  {
    id: "niyyah",
    name: "نیت",
    arabicName: "نِيَّة",
    posture: "qiyam",
    arabic: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَىٰ",
    translit: "Nawaytu an usalliya lillahi ta'ala.",
    urdu: "قبلہ رُخ کھڑے ہوں اور دل میں اُس نماز کا ارادہ کریں جو ادا کر رہے ہیں — مثلاً »میں نے اللہ کے لیے ظہر کی چار رکعت فرض ادا کرنے کی نیت کی«۔ نیت کا اصل مقام دل ہے، زبان کے الفاظ شرط نہیں۔",
    fiqh: {
      hanafi: "نیت دل میں ہو؛ زبان سے کہنا مستحب ہے۔",
      "ahle-hadith": "نیت صرف دل کا ارادہ ہے، الفاظ لازم نہیں۔",
      jafari: "نیت میں قربتِ الٰہی کا ارادہ شرط ہے۔"
    }
  },
  {
    id: "takbir",
    name: "تکبیرِ تحریمہ",
    arabicName: "تَكْبِير",
    posture: "takbir",
    arabic: "اللَّهُ أَكْبَرُ",
    translit: "Allahu Akbar — اللہ سب سے بڑا ہے",
    urdu: "دونوں ہاتھ کانوں کی لو تک اٹھائیں اور »اللہ اکبر« کہیں۔ اسی لمحے نماز شروع ہو جاتی ہے — اب بات کرنا، ادھر اُدھر دیکھنا اور بے ضرورت حرکت نماز توڑ دیتی ہے۔",
    fiqh: {
      hanafi: "مرد ہاتھ کانوں کی لو تک اٹھائیں، پھر ناف کے نیچے باندھیں۔",
      "ahle-hadith": "ہاتھ کندھوں تک اٹھائیں اور سینے پر باندھیں۔",
      jafari: "ہاتھ کانوں تک اٹھائیں، پھر سینے پر رکھیں۔"
    }
  },
  {
    id: "qiyam",
    name: "قیام و ثناء",
    arabicName: "ثَنَاء",
    posture: "qiyam",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",
    translit: "Subhanaka Allahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk.",
    urdu: "ہاتھ باندھ کر سیدھے کھڑے ہوں، نظر سجدہ گاہ پر رکھیں اور ثناء پڑھیں۔ ثناء صرف پہلی رکعت کے شروع میں پڑھی جاتی ہے۔",
    fiqh: {
      hanafi: "مرد ہاتھ ناف کے نیچے، عورتیں سینے پر باندھیں۔",
      "ahle-hadith": "ہاتھ سینے پر باندھیں اور نظر سجدہ گاہ پر رکھیں۔",
      jafari: "ہاتھ سینے پر، پاؤں چار انگلیوں کے فاصلے پر۔"
    }
  },
  {
    id: "taawwudh",
    name: "تعوذ و تسمیہ",
    arabicName: "تَعَوُّذ",
    posture: "qiyam",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۞ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    translit: "A'udhu billahi minash-shaytanir-rajim. Bismillahir-Rahmanir-Rahim.",
    urdu: "ثناء کے بعد »اعوذ باللہ من الشیطان الرجیم« اور »بسم اللہ الرحمن الرحیم« پڑھیں، پھر سورۃ الفاتحہ شروع کریں۔ تعوذ و تسمیہ پہلی رکعت میں پڑھی جاتی ہے۔",
    fiqh: {
      hanafi: "تعوذ و تسمیہ ہر رکعت میں، آہستہ پڑھیں۔",
      "ahle-hadith": "تعوذ پہلی رکعت میں، تسمیہ ہر رکعت میں۔",
      jafari: "تعوذ و تسمیہ ہر رکعت میں پہلے پڑھیں۔"
    }
  },
  {
    id: "fatiha",
    name: "سورۃ الفاتحہ",
    arabicName: "فَاتِحَة",
    posture: "qiyam",
    arabic: surahText("fatiha"),
    translit: "Bismillahir-Rahmanir-Rahim. Alhamdu lillahi rabbil 'alameen. Ar-Rahmanir-Raheem. Maliki yawmid-deen. Iyyaka na'budu wa iyyaka nasta'een. Ihdinas-siratal-mustaqeem. Siratal-ladheena an'amta 'alayhim ghayril-maghdubi 'alayhim wa lad-dalleen.",
    urdu: "سورۃ الفاتحہ مکمل پڑھیں اور آخر میں »آمین« کہیں۔ فاتحہ ہر رکعت میں پڑھنا ضروری ہے؛ اگر بھول جائیں تو آخر میں سجدۂ سہو کریں۔",
    fiqh: {
      hanafi: "امام کے پیچھے مقتدی فاتحہ نہیں پڑھتا۔",
      "ahle-hadith": "امام اور مقتدی دونوں فاتحہ پڑھتے ہیں۔",
      jafari: "فاتحہ کی جگہ حمد و سورت پڑھی جاتی ہے، پہلی دو رکعتوں میں۔"
    }
  },
  {
    id: "surah",
    name: "سورت ملانا",
    arabicName: "سُورَة",
    posture: "qiyam",
    arabic: surahText("ikhlas"),
    translit: "Qul huwa Allahu ahad. Allahus-samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.",
    urdu: "پہلی دو رکعتوں میں فاتحہ کے بعد کوئی سورت یا کم از کم تین آیات پڑھیں — مثلاً سورۃ الاخلاص۔ تیسری اور چوتھی رکعت میں صرف فاتحہ کافی ہے۔",
    fiqh: {
      hanafi: "پہلی دو رکعتوں میں سورت واجب ہے، تیسری چوتھی میں نہیں۔",
      "ahle-hadith": "ہر رکعت میں فاتحہ، پہلی دو میں مزید سورت۔",
      jafari: "پہلی دو رکعتوں میں فاتحہ کے بعد مکمل سورت۔"
    }
  },
  {
    id: "ruku",
    name: "رکوع",
    arabicName: "رُكُوع",
    posture: "ruku",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    translit: "Subhana Rabbiyal 'Azeem — تین بار",
    urdu: "»اللہ اکبر« کہہ کر جھکیں، گھٹنوں پر ہاتھ رکھیں، کمر سیدھی اور سر کمر کے برابر رکھیں۔ تین بار تسبیح پڑھیں اور اطمینان سے کھڑے ہوں۔",
    fiqh: {
      hanafi: "رکوع میں انگلیوں کا خم اور نظریں قدموں پر۔",
      "ahle-hadith": "کمر اور سر ایک سطح پر، ہاتھ گھٹنوں پر مضبوطی سے۔",
      jafari: "رکوع میں ذکر تین بار، جسم ساکن رہے۔"
    }
  },
  {
    id: "qawmah",
    name: "قومہ",
    arabicName: "قَوْمَة",
    posture: "qiyam",
    arabic: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۞ رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
    translit: "Sami' Allahu liman hamidah, Rabbana wa lakal hamdu hamdan kathiran tayyiban mubarakan fih.",
    urdu: "رکوع سے اٹھتے ہوئے »سمع اللہ لمن حمدہ« اور سیدھے کھڑے ہو کر »ربنا ولک الحمد حمدا کثیرا طیبا مبارکا فیہ« کہیں۔ یہ قومہ ہے — رکوع اور سجدے کے درمیان سیدھا کھڑا ہونا۔",
    fiqh: {
      hanafi: "امام کے بعد مقتدی »ربنا لک الحمد« کہے۔",
      "ahle-hadith": "رفع یدین کرتے ہوئے سیدھے ہوں۔",
      jafari: "قومہ میں »سمع اللہ لمن حمده« کہیں۔"
    }
  },
  {
    id: "sujud",
    name: "سجدہ",
    arabicName: "سُجُود",
    posture: "sujud",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    translit: "Subhana Rabbiyal A'la — تین بار",
    urdu: "»اللہ اکبر« کہہ کر سجدے میں جائیں: پیشانی اور ناک، دونوں ہتھیلیاں، گھٹنے اور انگلیاں زمین پر رکھیں۔ تین بار تسبیح پڑھیں۔",
    fiqh: {
      hanafi: "پیشانی اور ناک دونوں زمین پر، بازو زمین سے الگ۔",
      "ahle-hadith": "سات اعضاء پر سجدہ، کہنیاں زمین سے اٹھی رہیں۔",
      jafari: "سجدہ مہر یا زمین پر ہو، پیشانی مہر کے وسط پر۔"
    }
  },
  {
    id: "jalsa",
    name: "جلسہ",
    arabicName: "جَلْسَة",
    posture: "qadah",
    arabic: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
    translit: "Rabbighfir li, rabbighfir li",
    urdu: "پہلے سجدے سے سر اٹھا کر مختصر بیٹھیں اور دو بار »رب اغفر لی« کہیں۔ اتنا ٹھہریں کہ ہر عضو سکون پا لے، پھر دوسرا سجدہ کریں۔",
    fiqh: {
      hanafi: "بایاں پاؤں بچھا کر اُس پر بیٹھیں۔",
      "ahle-hadith": "اِقعاء اور تورک دونوں صورتیں روایت میں ہیں۔",
      jafari: "دونوں سجدوں کے درمیان اطمینان سے بیٹھیں۔"
    }
  },
  {
    id: "sujud2",
    name: "دوسرا سجدہ",
    arabicName: "سُجُود ثَانٍ",
    posture: "sujud",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    translit: "Subhana Rabbiyal A'la — تین بار",
    urdu: "»اللہ اکبر« کہہ کر دوبارہ سجدہ کریں اور تین بار تسبیح پڑھیں۔ دوسرے سجدے سے ایک رکعت مکمل ہو جاتی ہے؛ دوسری رکعت کے لیے »اللہ اکبر« کہہ کر کھڑے ہوں۔",
    fiqh: {
      hanafi: "ہر رکعت میں دو سجدے فرض ہیں۔",
      "ahle-hadith": "ہر رکعت میں دو سجدے، دونوں میں اطمینان۔",
      jafari: "ہر رکعت میں دو سجدے، درمیان میں جلسہ۔"
    }
  },
  {
    id: "tashahhud",
    name: "قعدہ و تشہد",
    arabicName: "تَشَهُّد",
    posture: "qadah",
    arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    translit: "At-tahiyyatu lillahi was-salawatu wat-tayyibat… Ash-hadu an la ilaha illallahu wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
    urdu: "ہر دوسری رکعت کے بعد بیٹھ کر تشہد پڑھیں۔ »اشھد ان لا الہ الا اللہ« پر شہادت کی انگلی اٹھائیں اور »اللہ« پر گرا دیں۔",
    fiqh: {
      hanafi: "تشہد میں شہادت کی انگلی صرف »اللہ« پر اٹھائیں۔",
      "ahle-hadith": "ہر قعدے میں تشہد، درود کے بعد دعا۔",
      jafari: "تشہد کے بعد سلام سے پہلے قنوت و دعا۔"
    }
  },
  {
    id: "durood",
    name: "درودِ ابراہیمی",
    arabicName: "دُرُود",
    posture: "qadah",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    translit: "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammadin kama sallayta 'ala Ibrahima wa 'ala ali Ibrahima innaka Hamidum Majid…",
    urdu: "آخری قعدے میں تشہد کے بعد درودِ ابراہیمی پڑھیں — پہلا حصہ »اللھم صلِّ« اور دوسرا »اللھم بارک«۔",
    fiqh: {
      hanafi: "آخری قعدے میں درود پڑھنا سنت مؤکدہ ہے۔",
      "ahle-hadith": "درود کے بعد دعا، پھر سلام۔",
      jafari: "تشہد کے بعد درود، پھر سلام۔"
    }
  },
  {
    id: "dua",
    name: "دعائے ماثورہ",
    arabicName: "دُعَاء",
    posture: "qadah",
    arabic: "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    translit: "Allahumma inni zalamtu nafsi zulman kathiran wa la yaghfirudh-dhunuba illa anta faghfir li maghfiratan min 'indika warhamni innaka antal-Ghafurur-Rahim.",
    urdu: "درود کے بعد دعائے ماثورہ پڑھیں۔ چاہیں تو »ربنا آتنا فی الدنیا حسنۃ…« بھی شامل کریں — سلام سے پہلے دعا قبولیت کا وقت ہے۔",
    fiqh: {
      hanafi: "سلام سے پہلے دعا مانگنا مسنون ہے۔",
      "ahle-hadith": "درود کے بعد کوئی بھی مسنون دعا پڑھیں۔",
      jafari: "سلام سے پہلے دعا و قنوت کا موقع ہے۔"
    }
  },
  {
    id: "salam",
    name: "سلام",
    arabicName: "سَلَام",
    posture: "salam",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    translit: "As-salamu 'alaykum wa rahmatullah",
    urdu: "پہلے دائیں طرف، پھر بائیں طرف منہ پھیر کر سلام کہیں۔ سلام کے ساتھ نماز مکمل ہو جاتی ہے؛ پھر »اللھم انت السلام…« اور تعقیبات پڑھیں۔",
    fiqh: {
      hanafi: "دونوں طرف سلام فرض، تین بار سلام کی روایت بھی ہے۔",
      "ahle-hadith": "دائیں اور بائیں سلام، رخ کافی مڑے۔",
      jafari: "سلام کے بعد تکبیر و تعقیبات پڑھیں۔"
    }
  }
];

/* پانچ نمازوں کی رکعتیں (حنفی ترتیب) */
export const RAKAT = [
  { name: "فجر", time: "صبح صادق تا طلوعِ آفتاب", fard: 2, sunnah: "2 سنت مؤکدہ", nafl: "—" },
  { name: "ظہر", time: "زوال کے بعد", fard: 4, sunnah: "4 + 2 سنت مؤکدہ", nafl: "2 نفل" },
  { name: "عصر", time: "عصر تا غروبِ آفتاب", fard: 4, sunnah: "4 غیر مؤکدہ", nafl: "—" },
  { name: "مغرب", time: "غروب کے فوراً بعد", fard: 3, sunnah: "2 سنت مؤکدہ", nafl: "2 نفل" },
  { name: "عشاء", time: "شفق غائب ہونے کے بعد", fard: 4, sunnah: "2 سنت مؤکدہ", nafl: "3 وتر + 2 نفل" }
];

export const SALAH_TIPS = [
  "تیسری اور چوتھی رکعت میں صرف سورۃ الفاتحہ پڑھیں، بعد میں سورت نہیں۔",
  "ہر دو رکعت کے بعد قعدہ ہے؛ آخری قعدے میں تشہد، درود اور دعا کے بعد سلام پھیریں۔",
  "رکوع، سجدہ اور جلسہ میں کم از کم ایک تسبیح کے برابر ٹھہرنا (اطمینان) واجب ہے۔",
  "وتر واجب ہے — عشاء کے بعد تین رکعت، دو رکعت پر تشہد کے بعد تیسری کھڑے ہوں۔",
  "بھول چوک کی تلافی کے لیے آخری قعدے میں سجدۂ سہو کریں۔"
];

/* namaz posture photos — image path, focal point and attribution in one place */
export const POSTURES = {
  qiyam: {
    img: "./assets/images/namaz/qiyam.jpg",
    focus: 32,
    author: "Pharouqenr",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Muslim_Standing_in_Prayer_with_Hands_Placed_on_the_Chest.jpg"
  },
  takbir: {
    img: "./assets/images/namaz/takbir.jpg",
    focus: 18,
    author: "Pharouqenr",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Takbiratul_Ihram_%E2%80%93_The_Beginning_of_Prayer_in_Islam.jpg"
  },
  ruku: {
    img: "./assets/images/namaz/ruku.jpg",
    focus: 28,
    author: "Pharouqenr",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Muslim_Performing_Ruk%C5%AB%CA%BF_in_Prayer_During_Ramadan.jpg"
  },
  sujud: {
    img: "./assets/images/namaz/sujud.jpg",
    focus: 56,
    author: "Pharouqenr",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:A_Muslim_worshipper_performs_suj%C5%ABd_(prostration)_during_prayer_in_the_holy_month_of_Ramadan.jpg"
  },
  qadah: {
    img: "./assets/images/namaz/qadah.jpg",
    focus: 22,
    author: "Pharouqenr",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Final_Sitting_(Tashahhud)_in_Prayer_with_Finger_Raised.jpg"
  },
  salam: {
    img: "./assets/images/namaz/salam.jpg",
    focus: 50,
    author: "Muhammad Mahdi Karim",
    license: "GFDL 1.2",
    url: "https://commons.wikimedia.org/wiki/File:Taslim_right.jpg"
  }
};


export const DUAS = [
  {
    id: "morning",
    cat: "صبح",
    title: "صبح کی دعا",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    urdu: "ہم نے صبح کی اور ساری بادشاہی اللہ کے لیے صبح ہوئی۔ سب تعریف اللہ کے لیے ہے، اُس کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اُس کا کوئی شریک نہیں۔",
    ref: "مسلم — 2723",
    count: 1
  },
  {
    id: "evening",
    cat: "شام",
    title: "شام کی دعا",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    urdu: "ہم نے شام کی اور ساری بادشاہی اللہ کے لیے شام ہوئی۔ سب تعریف اللہ کے لیے ہے، اُس کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اُس کا کوئی شریک نہیں۔",
    ref: "مسلم — 2723",
    count: 1
  },
  {
    id: "before-food",
    cat: "کھانا",
    title: "کھانے سے پہلے",
    arabic: "بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ",
    urdu: "اللہ کے نام سے اور اللہ ہی کی برکت پر (کھانا شروع کرتا ہوں)۔ بھول جائیں تو »بسم اللہ اولہ و آخرہ« کہہ لیں۔",
    ref: "ابو داؤد — 3767",
    count: 1
  },
  {
    id: "after-food",
    cat: "کھانا",
    title: "کھانے کے بعد",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    urdu: "سب تعریف اللہ کے لیے جو ہمیں کھلایا، پلایا اور مسلمان بنایا۔",
    ref: "ترمذی — 3457",
    count: 1
  },
  {
    id: "travel",
    cat: "سفر",
    title: "سفر کی دعا",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    urdu: "پاک ہے وہ ذات جس نے یہ سواری ہمارے لیے مسخر کی، ورنہ ہم اس کے قابو میں نہ آ سکتے تھے، اور بے شک ہم اپنے رب کی طرف لوٹنے والے ہیں۔",
    ref: "مسلم — 1342",
    count: 1
  },
  {
    id: "sleep",
    cat: "سونا",
    title: "سونے سے پہلے",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    urdu: "اے اللہ! تیرے نام سے میں مرتا ہوں (سوتا ہوں) اور جیتا ہوں (جاگتا ہوں)۔",
    ref: "بخاری — 6324",
    count: 1
  },
  {
    id: "anger",
    cat: "روزمرہ",
    title: "غصے کے وقت",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    urdu: "میں اللہ کی پناہ مانگتا ہوں شیطان مردود سے۔ غصہ آئے تو خاموش ہو جائیں اور وضو کر لیں۔",
    ref: "بخاری — 3282",
    count: 3
  }
];

export const DUAS_CATS = ["سب", "صبح", "شام", "کھانا", "سفر", "سونا", "روزمرہ"];

export const PLAYLIST = [
  {
    id: "takbir",
    title: "تکبیرِ تحریمہ",
    arabic: "اللَّهُ أَكْبَرُ",
    dur: 12,
    saraiki: "اللہ سبھ کنوں وَݙا ہے"
  },
  {
    id: "sana",
    title: "ثناء",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ",
    dur: 26,
    saraiki: "اے اللہ! تیݙی تعریف اے تے تیݙا ناں برکت والا ہے"
  },
  {
    id: "taawwudh",
    title: "تعوذ و تسمیہ",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ — بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    dur: 18,
    saraiki: "میں اللہ دی پناہ منگداں شیطان مردود کنوں"
  },
  {
    id: "fatiha",
    title: "سورۃ الفاتحہ",
    arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    dur: 38,
    saraiki: "سبھ تعریفاں اللہ سانگے ہِن جیڑھا سارے جہانیں دا پالن ہار ہے"
  },
  {
    id: "ruku",
    title: "رکوع کی تسبیح",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    dur: 16,
    saraiki: "پاک اے میݙا رب جیڑھا ٻہوں عظمت والا ہے"
  },
  {
    id: "sujud",
    title: "سجدے کی تسبیح",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    dur: 15,
    saraiki: "پاک اے میݙا رب جیڑھا سبھ کنوں اُچا ہے"
  },
  {
    id: "tashahhud",
    title: "تشہد",
    arabic: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ",
    dur: 24,
    saraiki: "ساریاں زبانی عبادتاں اللہ سانگے ہِن"
  },
  {
    id: "salam",
    title: "سلام اور دعا",
    arabic: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    dur: 20,
    saraiki: "تُہاݙے اُتے سلامتی ہووے تے اللہ دی رحمت تے برکتاں"
  }
];

/* Latin transliterations — used only when the device has no Arabic voice. */
export const SPOKEN_LATIN = {
  takbir: "Allahu Akbar",
  sana: "Subhanaka Allahumma wa bihamdika wa tabarakasmuka",
  taawwudh: "A'udhu billahi minash shaytanir rajim. Bismillahir Rahmanir Rahim",
  fatiha: "Alhamdu lillahi rabbil 'alameen",
  ruku: "Subhana Rabbiyal 'Azeem",
  sujud: "Subhana Rabbiyal A'la",
  tashahhud: "At-tahiyyatu lillahi was-salawatu wat-tayyibat",
  salam: "As-salamu 'alaykum wa rahmatullah"
};

export const QUIZ = [
  {
    id: "q1",
    q: "نماز میں »قیام« سے کیا مراد ہے؟",
    options: ["کھڑا ہونا", "جھکنا", "بیٹھنا", "سجدہ کرنا"],
    answer: 0,
    exp: "قیام کے معنی کھڑے ہونے کے ہیں۔ نماز میں سینہ قبلہ رُخ کھڑا ہونا اور اطمینان رکھنا ضروری ہے۔"
  },
  {
    id: "q2",
    q: "وضو میں چہرہ کتنی بار دھویا جاتا ہے؟",
    options: ["ایک بار", "دو بار", "تین بار", "پانچ بار"],
    answer: 2,
    exp: "فرض ایک بار ہے اور سنت تین بار۔ تین سے زیادہ بار دھونا پانی کا ضیاع ہے۔"
  },
  {
    id: "q3",
    q: "سجدے میں کون سی تسبیح پڑھی جاتی ہے؟",
    options: ["سُبْحَانَ رَبِّيَ الْعَظِيمِ", "سُبْحَانَ رَبِّيَ الْأَعْلَى", "رَبِّ اغْفِرْ لِي", "السَّلَامُ عَلَيْكُمْ"],
    answer: 1,
    exp: "سجدہ بندے کے قریب ہونے کا مقام ہے، اس لیے »سُبْحَانَ رَبِّيَ الْأَعْلَى« پڑھی جاتی ہے۔"
  },
  {
    id: "q4",
    q: "قرآنِ کریم کی پہلی سورت کون سی ہے؟",
    options: ["سورۃ الاخلاص", "سورۃ الناس", "سورۃ الفاتحہ", "سورۃ الفلق"],
    answer: 2,
    exp: "سورۃ الفاتحہ مصحف کی پہلی سورت ہے اور اسی لیے اُسے »ام الکتاب« کہا جاتا ہے۔"
  },
  {
    id: "q5",
    q: "تجوید میں »غنہ« کا کیا مطلب ہے؟",
    options: ["ناک سے آواز نکالنا", "آواز بلند کرنا", "وقف کرنا", "حروف ملا کر پڑھنا"],
    answer: 0,
    exp: "غنہ نون و میم مشدّد کی ناک سے گونجتی ہوئی آواز ہے، جو تقریباً دو حرکت تک رکھی جاتی ہے۔"
  }
];

export const ACHIEVEMENTS = [
  { id: "first", title: "پہلا سبق", sub: "پہلا سبق مکمل", icon: "book", need: "done" },
  { id: "wudu", title: "وضو مکمل", sub: "نو مراحل", icon: "droplet", need: "wudu" },
  { id: "streak", title: "سات دن", sub: "روزانہ حاضری", icon: "flame", need: "streak" },
  { id: "quiz", title: "کوئز ماہر", sub: "80٪ سے زیادہ", icon: "trophy", need: "quiz" }
];

export const WEEKLY = [
  { d: "پیر", v: 58 },
  { d: "منگل", v: 82 },
  { d: "بدھ", v: 44 },
  { d: "جمعرات", v: 90 },
  { d: "جمعہ", v: 68 },
  { d: "ہفتہ", v: 100 },
  { d: "اتوار", v: 74 }
];

export const FIQH_BY_ID = Object.fromEntries(FIQH.map(f => [f.id, f]));
export const SURAH_BY_ID = Object.fromEntries(SURAHS.map(s => [s.id, s]));
export const TRACK_BY_ID = Object.fromEntries(PLAYLIST.map(t => [t.id, t]));

/* Complete translation of a whole surah, built ayah by ayah. */
const surahMeaning = (id, lang) => (SURAH_BY_ID[id] ? SURAH_BY_ID[id].ayahs
  .map(a => (lang === "ur" ? a.urdu : ((AYAH_TRANSLATIONS[`${id}:${a.n}`] || {})[lang] || "")))
  .filter(Boolean)
  .join(" ") : "");

/* English and Saraiki text for every Namaz action's tasbeeh.
   The Admin Panel stores overrides on top of these defaults. */
export const TASBEEH_TRANSLATIONS = {
  niyyah: {
    ur: "میں نے اللہ تعالیٰ کے لیے نماز پڑھنے کی نیت کی۔",
    en: "I intend to pray for Allah, the Most High.",
    sr: "میں اللہ تعالیٰ سانگے نیت کرینداں۔"
  },
  takbir: {
    ur: "اللہ سب سے بڑا ہے۔",
    en: "Allah is the Greatest.",
    sr: "اللہ سبھ کنوں وَݙا ہے۔"
  },
  qiyam: {
    ur: "اے اللہ! تو پاک ہے، تیری ہی تعریف ہے، تیرا نام برکت والا ہے، تیری شان بلند ہے اور تیرے سوا کوئی معبود نہیں۔",
    en: "Glory be to You, O Allah, and praise be to You; blessed is Your name, exalted is Your majesty, and there is no god besides You.",
    sr: "اے اللہ! تیݙی تعریف اے تے تیݙا ناں برکت والا ہے، تیݙی شان سبھ کنوں اُچی ہے تے تیݙے سوا کوئی معبود کائنی۔"
  },
  taawwudh: {
    ur: "میں اللہ کی پناہ مانگتا ہوں شیطان مردود سے۔ اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔",
    en: "I seek refuge in Allah from the accursed Satan. In the name of Allah, the Most Gracious, the Most Merciful.",
    sr: "میں اللہ دی پناہ منگداں شیطان مردود کنوں۔ اللہ دے ناں نال جیڑھا ٻہوں مہربان رحم والا ہے۔"
  },
  fatiha: {
    ur: surahMeaning("fatiha", "ur"),
    en: surahMeaning("fatiha", "en"),
    sr: surahMeaning("fatiha", "sr")
  },
  surah: {
    ur: surahMeaning("ikhlas", "ur"),
    en: surahMeaning("ikhlas", "en"),
    sr: surahMeaning("ikhlas", "sr")
  },
  ruku: {
    ur: "پاک ہے میرا رب جو بہت عظمت والا ہے۔",
    en: "Glory be to my Lord, the Magnificent.",
    sr: "پاک اے میݙا رب جیڑھا ٻہوں عظمت والا ہے۔"
  },
  qawmah: {
    ur: "اللہ اُس کی سنتا ہے جو اُس کی تعریف کرے۔ اے ہمارے رب! سب تعریف تیری ہے۔",
    en: "Allah hears the one who praises Him. Our Lord, to You belongs all praise.",
    sr: "اللہ سُݨدے جیڑھا اُس دی تعریف کرے۔ اے ساݙے رب! سبھ تعریف تیݙی ہے۔"
  },
  sujud: {
    ur: "پاک ہے میرا رب جو سب سے بلند ہے۔",
    en: "Glory be to my Lord, the Most High.",
    sr: "پاک اے میݙا رب جیڑھا سبھ کنوں اُچا ہے۔"
  },
  jalsa: {
    ur: "اے میرے رب! مجھے بخش دے۔",
    en: "My Lord, forgive me.",
    sr: "اے میݙے رب! میکوں بخش ݙے۔"
  },
  sujud2: {
    ur: "پاک ہے میرا رب جو سب سے بلند ہے۔",
    en: "Glory be to my Lord, the Most High.",
    sr: "پاک اے میݙا رب جیڑھا سبھ کنوں اُچا ہے۔"
  },
  tashahhud: {
    ur: "ساری زبانی عبادتیں، نمازیں اور پاکیزہ چیزیں اللہ کے لیے ہیں۔ اے نبی! آپ پر سلامتی ہو اور اللہ کی رحمت و برکات۔ ہم پر اور اللہ کے نیک بندوں پر سلامتی ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور محمدﷺ اُس کے بندے اور رسول ہیں۔",
    en: "All greetings, prayers and pure words are for Allah. Peace be upon you, O Prophet, and Allah's mercy and blessings. Peace be upon us and the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and messenger.",
    sr: "ساریاں زبانی عبادتاں، نمازاں تے پاکیزہ ڳالھیں اللہ سانگے ہِن۔ اے نبی! تُہاݙے اُتے سلامتی ہووے تے اللہ دی رحمت تے برکتاں۔ میں گواہی ݙینداں جو اللہ توں سوا کوئی معبود کائنی تے محمد ﷺ اُس دے بندے تے رسول ہِن۔"
  },
  durood: {
    ur: "اے اللہ! محمدﷺ اور آلِ محمد پر رحمت نازل فرما، جیسے تُو نے ابراہیمؑ اور آلِ ابراہیم پر رحمت نازل فرمائی۔ بیشک تُو تعریف والا بزرگی والا ہے۔ اے اللہ! محمدﷺ اور آلِ محمد پر برکت نازل فرما، جیسے تُو نے ابراہیمؑ اور آلِ ابراہیم پر برکت نازل فرمائی۔ بیشک تُو تعریف والا بزرگی والا ہے۔",
    en: "O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. You are Praiseworthy, Most Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim. You are Praiseworthy, Most Glorious.",
    sr: "اے اللہ! محمد ﷺ تے محمدؐ دی آل تے رحمت لَا، جیویں ابراہیمؑ تے اُنہاں دی آل تے رحمت لائی ہئی۔ بے شک تُوں تعریف والا بزرگی والا ہے۔ اے اللہ! محمد ﷺ تے اُنہاں دی آل تے برکت لَا، جیویں ابراہیمؑ تے اُنہاں دی آل تے برکت لائی ہئی۔"
  },
  dua: {
    ur: "اے اللہ! میں نے اپنی جان پر بہت ظلم کیا اور گناہ تیرے سوا کوئی نہیں بخش سکتا۔ مجھے اپنی طرف سے بخش دے اور مجھ پر رحم فرما۔ بیشک تُو بہت بخشنے والا رحم کرنے والا ہے۔",
    en: "O Allah, I have wronged myself greatly, and no one forgives sins except You. Forgive me with a forgiveness from Yourself and have mercy on me. You are the Most Forgiving, the Most Merciful.",
    sr: "اے اللہ! میں اپݨے آپ تے ٻہوں ظلم کیتا تے بخشش تیݙے سوا کوئی نئیں کر سڳدا۔ میکوں اپݨی طرفوں بخش ݙے تے رحم کر، بے شک تُوں ٻہوں بخشنے والا رحم کرݨ والا ہے۔"
  },
  salam: {
    ur: "تم پر سلامتی ہو اور اللہ کی رحمت۔",
    en: "Peace be upon you and the mercy of Allah.",
    sr: "تُہاݙے اُتے سلامتی ہووے تے اللہ دی رحمت۔"
  }
};

export const TRANSLATION_LANGS = [
  { id: "ur", label: "اردو", field: "urdu", lang: "ur", dir: "rtl" },
  { id: "en", label: "English", field: "en", lang: "en", dir: "ltr" },
  { id: "sr", label: "سرائیکی", field: "sr", lang: "skr", dir: "rtl" }
];

/* Resolve one action's tasbeeh: defaults from the step, then Admin overrides.
   An Admin field that exists is used even when empty, so clearing stays cleared;
   a removed tasbeeh resolves to nothing at all. */
export function tasbeehFor(step, override = {}) {
  if (override.removed) return { ar: "", urdu: "", en: "", sr: "", audio: "", removed: true };
  const tr = TASBEEH_TRANSLATIONS[step.id] || {};
  const has = (key) => Object.prototype.hasOwnProperty.call(override, key);
  const pick = (key, fallback) => (has(key) ? override[key] : fallback);
  return {
    ar: pick("ar", step.arabic),
    urdu: pick("urdu", step.ur || tr.ur || ""),
    en: pick("en", step.en || tr.en || ""),
    sr: pick("sr", step.sr || tr.sr || ""),
    audio: pick("audio", ""),
    removed: false
  };
}

/* The same action list, resolved for one school of thought. */
export function salahSteps(fiqh) {
  return salahStepsFor(fiqh, SALAH_STEPS);
}

export { SALAH_BY_FIQH, salahStepsFor };

/* Admin overrides are stored per method, so editing one school's action never
   changes another. A legacy flat entry is only honoured for the default method. */
export function tasbeehOverrideFor(content, fiqh, stepId) {
  const bag = (content && content.tasbeeh) || {};
  const perMethod = bag[fiqh];
  if (perMethod && typeof perMethod === "object" && perMethod[stepId]) return perMethod[stepId];
  const flat = bag[stepId];
  if (fiqh === "hanafi" && flat && typeof flat === "object") return flat;
  return {};
}

/* Translation recordings are stored per method and per action. */
export function salahMediaFor(salah, fiqh, stepId) {
  const bag = (salah && salah.media) || {};
  const perMethod = bag[fiqh];
  if (perMethod && typeof perMethod === "object" && perMethod[stepId]) return perMethod[stepId];
  const flat = bag[stepId];
  if (fiqh === "hanafi" && flat && typeof flat === "object") return flat;
  return {};
}

/* One image per method per action; empty means the built-in illustration. */
export function salahImageFor(salah, fiqh, stepId) {
  const bag = (salah && salah.images && salah.images[fiqh]) || {};
  return bag[stepId] || "";
}

/* Interface strings for the screens that carry the tasbeeh system. */
export const UI_TEXT = {
  "salah.title": { ur: "نماز مکمل سیکھیں", en: "Learn the full Salah", ar: "تعلّم الصلاة كاملة", sr: "نماز پوری سکھو" },
  "salah.sub": { ur: "رکن بہ رکن", en: "Posture by posture", ar: "ركناً بركن", sr: "رکن رکن" },
  "salah.step": { ur: "رکن", en: "Step", ar: "الركن", sr: "رکن" },
  "salah.tasbeeh": { ur: "تسبیح", en: "Tasbeeh", ar: "التسبيح", sr: "تسبیح" },
  "salah.play": { ur: "تسبیح سنیں", en: "Play tasbeeh", ar: "استمع التسبيح", sr: "تسبیح سُݨو" },
  "salah.stop": { ur: "روکیں", en: "Stop", ar: "إيقاف", sr: "روکو" },
  "salah.next": { ur: "اگلا رکن", en: "Next step", ar: "الركن التالي", sr: "اڳلا رکن" },
  "salah.prev": { ur: "پچھلا رکن", en: "Previous step", ar: "الركن السابق", sr: "پچھلا رکن" },
  "salah.done": { ur: "مشق مکمل", en: "Practice done", ar: "تم التدريب", sr: "مشق پوری" },
  "salah.mark": { ur: "مشق مکمل کے طور پر نشان زد کریں", en: "Mark as practised", ar: "علّم كمتدرَّب", sr: "مشق پوری نشانی لاؤ" },
  "salah.finish": { ur: "نماز مکمل — مشق کریں", en: "Salah complete — practise", ar: "تمت الصلاة — تدرّب", sr: "نماز پوری — مشق کرو" },
  "salah.order": { ur: "ارکان کی ترتیب", en: "Order of steps", ar: "ترتيب الأركان", sr: "ارکانیں دی ترتیب" },
  "salah.rakat": { ur: "رکعتوں کی تعداد", en: "Rakat per prayer", ar: "عدد الركعات", sr: "رکعتاں دی تعداد" },
  "salah.rakatSub": { ur: "پانچ نمازیں · فرض، سنت اور نفل", en: "Five prayers · fard, sunnah, nafl", ar: "الصلوات الخمس · فرض وسنة ونفل", sr: "پنج نمازاں · فرض، سنت تے نفل" },
  "salah.tips": { ur: "نہ بھولیں", en: "Don't forget", ar: "لا تنسَ", sr: "نہ بُھلو" },
  "salah.tipsSub": { ur: "مکمل نماز کی کلیدی باتیں", en: "Key points of the full salah", ar: "أساسيات الصلاة", sr: "پوری نماز دیاں ڳالھیں" },
  "salah.credits": { ur: "تصاویر کے ماخذ", en: "Photo credits", ar: "مصادر الصور", sr: "تصویریں دے ماخذ" },
  "salah.creditsSub": { ur: "آزاد لائسنس · وکی میڈیا کامنز", en: "Free licences · Wikimedia Commons", ar: "رخص حرة · ويكيميديا", sr: "آزاد لائسنس · وکی میڈیا" },
  "salah.practice": { ur: "لائیو آڈیو اور مشق", en: "Live audio & practice", ar: "صوت وممارسة", sr: "لائیو آڈیو تے مشق" },
  "salah.practiceSub": { ur: "اپنی تلاوت ریکارڈ کریں اور رہنمائی حاصل کریں", en: "Record your recitation and get feedback", ar: "سجّل تلاوتك واحصل على إرشاد", sr: "اپݨی تلاوت ریکارڈ کرو تے رہنمائی گھنو" },
  "admin.title": { ur: "ایڈمن پینل", en: "Admin panel", ar: "لوحة الإدارة", sr: "ایڈمن پینل" },
  "admin.sub": { ur: "مواد کی تدوین", en: "Content editing", ar: "تحرير المحتوى", sr: "مواد دی تدوین" },
  "admin.tasbeeh": { ur: "ارکانِ نماز و تسبیحات", en: "Namaz actions & tasbeeh", ar: "أركان الصلاة والتسبيحات", sr: "نماز دے ارکان تے تسبیحات" },
  "admin.tasbeehSub": { ur: "ہر رکن کی تسبیح، ترجمہ اور آڈیو — تبدیلی فوراً محفوظ ہوتی ہے", en: "Tasbeeh, translations and audio per step — saved instantly", ar: "تسبيح وترجمات وصوت لكل ركن — يُحفظ فوراً", sr: "ہر رکن دی تسبیح، ترجمہ تے آڈیو — فوراً محفوظ" },
  "admin.action": { ur: "عمل", en: "Action", ar: "الركن", sr: "عمل" },
  "admin.arabic": { ur: "عربی متن", en: "Arabic text", ar: "النص العربي", sr: "عربی متن" },
  "admin.urdu": { ur: "اردو ترجمہ", en: "Urdu translation", ar: "الترجمة الأردية", sr: "اردو ترجمہ" },
  "admin.en": { ur: "انگریزی ترجمہ", en: "English translation", ar: "الترجمة الإنجليزية", sr: "انگریزی ترجمہ" },
  "admin.sr": { ur: "سرائیکی ترجمہ", en: "Saraiki translation", ar: "الترجمة السرائيكية", sr: "سرائیکی ترجمہ" },
  "admin.audio": { ur: "تسبیح کی آڈیو", en: "Tasbeeh audio", ar: "صوت التسبيح", sr: "تسبیح دی آڈیو" },
  "admin.audioUrl": { ur: "آڈیو لنک", en: "Audio URL", ar: "رابط الصوت", sr: "آڈیو لنک" },
  "admin.upload": { ur: "آڈیو فائل منتخب کریں", en: "Choose audio file", ar: "اختر ملف صوت", sr: "آڈیو فائل چُݨو" },
  "admin.reset": { ur: "ڈیفالٹ بحال کریں", en: "Reset to default", ar: "استعادة الأصل", sr: "ڈیفالٹ بحال کرو" },
  "admin.remove": { ur: "تسبیح حذف کریں", en: "Remove tasbeeh", ar: "حذف التسبيح", sr: "تسبیح مٹاؤ" },
  "admin.removed": { ur: "اس رکن کی تسبیح حذف ہے — کوئی متن یا آڈیو نہیں دکھائی جائے گی", en: "Tasbeeh removed — this step shows no text or audio", ar: "التسبيح محذوف — لا يظهر نص أو صوت لهذا الركن", sr: "ایں رکن دی تسبیح مٹی ہوئی اے — کوئی متن یا آڈیو نہیں ݙکھسی" },
  "admin.saved": { ur: "محفوظ ہو گیا", en: "Saved", ar: "تم الحفظ", sr: "محفوظ تھی ڳیا" }
};

export function t(key, lang = "ur") {
  const entry = UI_TEXT[key];
  return (entry && (entry[lang] || entry.ur)) || key;
}

export function fiqhLabel(id) {
  return (FIQH_BY_ID[id] || FIQH[0]).name;
}

export function fiqhBadge(id, extra = "") {
  const f = FIQH_BY_ID[id] || FIQH[0];
  const cls = id === "ahle-hadith" ? "badge--ahle-hadith" : id === "jafari" ? "badge--jafari" : "badge--hanafi";
  return `<span class="badge ${cls} ${extra}"><span class="dot" style="background:currentColor;opacity:.7"></span>${f.name}</span>`;
}
