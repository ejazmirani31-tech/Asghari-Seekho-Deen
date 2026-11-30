/* Prayer content per Islamic school of thought.
   Every action carries its own wording, instructions, translations and posture
   for each method, so switching the method never mixes one school's practice
   into another. Hanafi and Ahl-e-Hadith share the Arabic of some actions, but
   the instructions, hand placement and notes are still kept separately below. */

/* ---------------- shared Arabic blocks ---------------- */

const AR = {
  niyyah: {
    ar: "نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَىٰ",
    translit: "Nawaytu an usalliya lillahi ta'ala.",
    ur: "میں نے اللہ تعالیٰ کے لیے نماز پڑھنے کی نیت کی۔",
    en: "I intend to pray for Allah, the Most High.",
    sr: "میں اللہ تعالیٰ سانگے نیت کرینداں۔"
  },
  takbir: {
    ar: "اللَّهُ أَكْبَرُ",
    translit: "Allahu Akbar.",
    ur: "اللہ سب سے بڑا ہے۔",
    en: "Allah is the Greatest.",
    sr: "اللہ سبھ کنوں وَݙا ہے۔"
  },
  sana: {
    ar: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَىٰ جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ",
    translit: "Subhanaka Allahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk.",
    ur: "اے اللہ! تو پاک ہے، تیری ہی تعریف ہے، تیرا نام برکت والا ہے، تیری شان بلند ہے اور تیرے سوا کوئی معبود نہیں۔",
    en: "Glory be to You, O Allah, and praise be to You; blessed is Your name, exalted is Your majesty, and there is no god besides You.",
    sr: "اے اللہ! تیݙی تعریف اے تے تیݙا ناں برکت والا ہے، تیݙی شان سبھ کنوں اُچی ہے تے تیݙے سوا کوئی معبود کائنی۔"
  },
  wajjahtu: {
    ar: "وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ",
    translit: "Wajjahtu wajhiya lilladhi fataras-samawati wal-arda hanifan musliman wa ma ana minal-mushrikin.",
    ur: "میں نے اپنا رخ اُس ذات کی طرف کیا جس نے آسمان و زمین پیدا کیے، یکسو مسلمان ہو کر؛ اور میں مشرکوں میں سے نہیں ہوں۔",
    en: "I have turned my face to the One who created the heavens and the earth, upright and submitted, and I am not of those who associate partners with Him.",
    sr: "میں اپݨاں رُخ اُس ذات ول کیتا جیڑھیں آسمان تے زمین بݨائے، ہک مسلمان تھی کے؛ تے میں مشرکیں وِچوں کائنی۔"
  },
  taawwudh: {
    ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۞ بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    translit: "A'udhu billahi minash-shaytanir-rajim. Bismillahir-Rahmanir-Rahim.",
    ur: "میں اللہ کی پناہ مانگتا ہوں شیطان مردود سے۔ اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے۔",
    en: "I seek refuge in Allah from the accursed Satan. In the name of Allah, the Most Gracious, the Most Merciful.",
    sr: "میں اللہ دی پناہ منگداں شیطان مردود کنوں۔ اللہ دے ناں نال جیڑھا ٻہوں مہربان رحم والا ہے۔"
  },
  /* The Arabic and translations of these two recitations are the complete
     surahs from the mushaf data in data.js — never a shortened excerpt. */
  fatiha: {},
  surah: {},
  ruku: {
    ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ",
    translit: "Subhana Rabbiyal 'Azeem — تین بار",
    ur: "پاک ہے میرا رب جو بہت عظمت والا ہے۔",
    en: "Glory be to my Lord, the Magnificent.",
    sr: "پاک اے میݙا رب جیڑھا ٻہوں عظمت والا ہے۔"
  },
  rukuShia: {
    ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ",
    translit: "Subhana Rabbiyal 'azeemi wa bihamdih — تین بار",
    ur: "پاک ہے میرا رب جو بہت عظمت والا ہے اور اُس کی ہی تعریف ہے۔",
    en: "Glory be to my Lord, the Magnificent, and praise be to Him.",
    sr: "پاک اے میݙا رب جیڑھا ٻہوں عظمت والا ہے تے اُس دی تعریف اے۔"
  },
  qawmah: {
    ar: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۞ رَبَّنَا وَلَكَ الْحَمْدُ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
    translit: "Sami' Allahu liman hamidah, Rabbana wa lakal hamdu hamdan kathiran tayyiban mubarakan fih.",
    ur: "اللہ اُس کی سنتا ہے جو اُس کی تعریف کرے۔ اے ہمارے رب! تیری ہی تعریف ہے، بہت زیادہ، پاکیزہ اور برکت والی۔",
    en: "Allah hears the one who praises Him. Our Lord, to You belongs all praise, abundant, pure and blessed.",
    sr: "اللہ سُݨدے جیڑھا اُس دی تعریف کرے۔ اے ساݙے رب! تیݙی ہی تعریف ہے، ٻہوں زیادہ، پاکیزہ تے برکت آلی۔"
  },
  qawmahShia: {
    ar: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ ۞ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    translit: "Sami' Allahu liman hamidah, alhamdu lillahi rabbil 'alameen.",
    ur: "اللہ اُس کی سنتا ہے جو اُس کی تعریف کرے۔ سب تعریف اللہ کے لیے جو تمام جہانوں کا پالنے والا ہے۔",
    en: "Allah hears the one who praises Him. All praise is for Allah, Lord of all the worlds.",
    sr: "اللہ سُݨدے جیڑھا اُس دی تعریف کرے۔ سبھ تعریفاں اللہ سانگے ہِن جیڑھا سارے جہانیں دا پالن ہار ہے۔"
  },
  sujud: {
    ar: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    translit: "Subhana Rabbiyal A'la — تین بار",
    ur: "پاک ہے میرا رب جو سب سے بلند ہے۔",
    en: "Glory be to my Lord, the Most High.",
    sr: "پاک اے میݙا رب جیڑھا سبھ کنوں اُچا ہے۔"
  },
  sujudShia: {
    ar: "سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ",
    translit: "Subhana Rabbiyal a'la wa bihamdih — تین بار",
    ur: "پاک ہے میرا رب جو سب سے بلند ہے اور اُس کی ہی تعریف ہے۔",
    en: "Glory be to my Lord, the Most High, and praise be to Him.",
    sr: "پاک اے میݙا رب جیڑھا سبھ کنوں اُچا ہے تے اُس دی تعریف اے۔"
  },
  jalsa: {
    ar: "رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي",
    translit: "Rabbighfir li, rabbighfir li.",
    ur: "اے میرے رب! مجھے بخش دے، اے میرے رب! مجھے بخش دے۔",
    en: "My Lord, forgive me; my Lord, forgive me.",
    sr: "اے میݙے رب! میکوں بخش ݙے، اے میݙے رب! میکوں بخش ݙے۔"
  },
  jalsaShia: {
    ar: "أَسْتَغْفِرُ اللَّهَ رَبِّي وَأَتُوبُ إِلَيْهِ",
    translit: "Astaghfirullaha rabbi wa atubu ilayh.",
    ur: "میں اپنے رب اللہ سے بخشش مانگتا ہوں اور اُس کی طرف رجوع کرتا ہوں۔",
    en: "I seek forgiveness from Allah, my Lord, and turn to Him.",
    sr: "میں اپݨے رب اللہ کنوں بخشش منگداں تے اُس ول مُڑداں۔"
  },
  tashahhud: {
    ar: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
    translit: "At-tahiyyatu lillahi was-salawatu wat-tayyibat… Ash-hadu an la ilaha illallahu wa ash-hadu anna Muhammadan 'abduhu wa rasuluh.",
    ur: "ساری زبانی عبادتیں، نمازیں اور پاکیزہ چیزیں اللہ کے لیے ہیں۔ اے نبی! آپ پر سلامتی ہو اور اللہ کی رحمت و برکات۔ ہم پر اور اللہ کے نیک بندوں پر سلامتی ہو۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں اور محمدﷺ اُس کے بندے اور رسول ہیں۔",
    en: "All greetings, prayers and pure words are for Allah. Peace be upon you, O Prophet, and Allah's mercy and blessings. Peace be upon us and the righteous servants of Allah. I bear witness that there is no god but Allah, and I bear witness that Muhammad is His servant and messenger.",
    sr: "ساریاں زبانی عبادتاں، نمازاں تے پاکیزہ ڳالھیں اللہ سانگے ہِن۔ اے نبی! تُہاݙے اُتے سلامتی ہووے تے اللہ دی رحمت تے برکتاں۔ میں گواہی ݙینداں جو اللہ توں سوا کوئی معبود کائنی تے محمد ﷺ اُس دے بندے تے رسول ہِن۔"
  },
  tashahhudShia: {
    ar: "الْحَمْدُ لِلَّهِ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
    translit: "Alhamdu lillah. Ash-hadu an la ilaha illallahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan 'abduhu wa rasuluh. Allahumma salli 'ala Muhammadin wa ali Muhammad.",
    ur: "سب تعریف اللہ کے لیے ہے۔ میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اُس کا کوئی شریک نہیں؛ اور محمدﷺ اُس کے بندے اور رسول ہیں۔ اے اللہ! محمد و آلِ محمد پر رحمت نازل فرما۔",
    en: "All praise is for Allah. I bear witness that there is no god but Allah, alone, without any partner; and I bear witness that Muhammad is His servant and messenger. O Allah, send blessings upon Muhammad and the family of Muhammad.",
    sr: "سبھ تعریف اللہ سانگے ہے۔ میں گواہی ݙینداں جو اللہ توں سوا کوئی معبود کائنی، او ہکلا ہے، اُس دا کوئی شریک کائنی؛ تے محمد ﷺ اُس دے بندے تے رسول ہِن۔ اے اللہ! محمدؐ تے اُنہاں دی آل تے رحمت لَا۔"
  },
  durood: {
    ar: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    translit: "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammadin kama sallayta 'ala Ibrahima wa 'ala ali Ibrahima innaka Hamidum Majid…",
    ur: "اے اللہ! محمدﷺ اور آلِ محمد پر رحمت نازل فرما، جیسے تُو نے ابراہیمؑ اور آلِ ابراہیم پر رحمت نازل فرمائی۔ بیشک تُو تعریف والا بزرگی والا ہے۔ اے اللہ! محمدﷺ اور آلِ محمد پر برکت نازل فرما، جیسے تُو نے ابراہیمؑ اور آلِ ابراہیم پر برکت نازل فرمائی۔ بیشک تُو تعریف والا بزرگی والا ہے۔",
    en: "O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. You are Praiseworthy, Most Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim. You are Praiseworthy, Most Glorious.",
    sr: "اے اللہ! محمد ﷺ تے محمدؐ دی آل تے رحمت لَا، جیویں ابراہیمؑ تے اُنہاں دی آل تے رحمت لائی ہئی۔ بے شک تُوں تعریف والا بزرگی والا ہے۔ اے اللہ! محمد ﷺ تے اُنہاں دی آل تے برکت لَا، جیویں ابراہیمؑ تے اُنہاں دی آل تے برکت لائی ہئی۔"
  },
  duroodShia: {
    ar: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
    translit: "Allahumma salli 'ala Muhammadin wa ali Muhammad.",
    ur: "اے اللہ! محمد و آلِ محمد پر رحمت نازل فرما۔",
    en: "O Allah, send blessings upon Muhammad and the family of Muhammad.",
    sr: "اے اللہ! محمدؐ تے اُنہاں دی آل تے رحمت لَا۔"
  },
  dua: {
    ar: "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ",
    translit: "Allahumma inni zalamtu nafsi zulman kathiran wa la yaghfirudh-dhunuba illa anta faghfir li maghfiratan min 'indika warhamni innaka antal-Ghafurur-Rahim.",
    ur: "اے اللہ! میں نے اپنی جان پر بہت ظلم کیا اور گناہ تیرے سوا کوئی نہیں بخش سکتا۔ مجھے اپنی طرف سے بخش دے اور مجھ پر رحم فرما۔ بیشک تُو بہت بخشنے والا رحم کرنے والا ہے۔",
    en: "O Allah, I have wronged myself greatly, and no one forgives sins except You. Forgive me with a forgiveness from Yourself and have mercy on me. You are the Most Forgiving, the Most Merciful.",
    sr: "اے اللہ! میں اپݨے آپ تے ٻہوں ظلم کیتا تے بخشش تیݙے سوا کوئی نئیں کر سڳدا۔ میکوں اپݨی طرفوں بخش ݙے تے رحم کر، بے شک تُوں ٻہوں بخشنے والا رحم کرݨ والا ہے۔"
  },
  duaShia: {
    ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    translit: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
    ur: "اے ہمارے رب! ہمیں دنیا میں بھی بھلائی دے اور آخرت میں بھی بھلائی، اور ہمیں آگ کے عذاب سے بچا۔",
    en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
    sr: "اے ساݙے رب! ساکوں دنیا وِچ وی بھلائی ݙے تے آخرت وِچ وی بھلائی، تے ساکوں اگ دے عذاب کنوں بچا۔"
  },
  salam: {
    ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ",
    translit: "As-salamu 'alaykum wa rahmatullah.",
    ur: "تم پر سلامتی ہو اور اللہ کی رحمت۔",
    en: "Peace be upon you and the mercy of Allah.",
    sr: "تُہاݙے اُتے سلامتی ہووے تے اللہ دی رحمت۔"
  },
  salamShia: {
    ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",
    translit: "As-salamu 'alaykum wa rahmatullahi wa barakatuh.",
    ur: "تم پر سلامتی ہو، اللہ کی رحمت اور برکات۔",
    en: "Peace be upon you, and the mercy of Allah and His blessings.",
    sr: "تُہاݙے اُتے سلامتی ہووے، اللہ دی رحمت تے برکتاں۔"
  }
};

/* ---------------- method-specific actions ---------------- */

export const SALAH_BY_FIQH = {
  hanafi: {
    niyyah: {
      ...AR.niyyah,
      urdu: "قبلہ رخ کھڑے ہو کر دل میں اُس نماز کا ارادہ کریں جو ادا کر رہے ہیں۔ نیت کا اصل مقام دل ہے؛ زبان سے کہنا مستحب ہے۔",
      note: "حنفی: نیت دل کا ارادہ ہے، زبان کے الفاظ شرط نہیں۔"
    },
    takbir: {
      ...AR.takbir,
      urdu: "دونوں ہاتھ کانوں کی لو تک اٹھائیں، ہتھیلیاں قبلہ رخ، پھر »اللہ اکبر« کہہ کر دایاں ہاتھ بائیں پر ناف کے نیچے باندھیں۔ اسی تکبیر سے نماز شروع ہوتی ہے۔",
      note: "حنفی: مرد ہاتھ ناف کے نیچے باندھیں؛ عورتیں سینے پر رکھیں۔"
    },
    qiyam: {
      ...AR.sana,
      urdu: "ناف کے نیچے ہاتھ باندھے سیدھے کھڑے ہوں، نظر سجدہ گاہ پر رکھیں اور ثناء پڑھیں — ثناء صرف پہلی رکعت کے آغاز میں۔",
      note: "حنفی: ہاتھ ناف کے نیچے؛ پاؤں چار انگلیوں کے فاصلے پر، نظر سجدہ گاہ پر۔"
    },
    taawwudh: {
      ...AR.taawwudh,
      urdu: "ثناء کے بعد آہستہ »اعوذ باللہ من الشیطان الرجیم« اور »بسم اللہ الرحمن الرحیم« پڑھیں، پھر سورۃ الفاتحہ شروع کریں۔",
      note: "حنفی: تعوذ و تسمیہ ہر رکعت میں آہستہ پڑھے جاتے ہیں؛ مقتدی بھی پڑھتا ہے۔"
    },
    fatiha: {
      ...AR.fatiha,
      urdu: "سورۃ الفاتحہ مکمل پڑھیں اور آخر میں آہستہ »آمین« کہیں۔",
      note: "حنفی: امام کے پیچھے مقتدی فاتحہ نہیں پڑھتا، خاموش رہ کر سنتا ہے۔"
    },
    surah: {
      ...AR.surah,
      urdu: "پہلی دو رکعتوں میں فاتحہ کے بعد کوئی سورت یا کم از کم تین آیات پڑھیں — مثلاً سورۃ الاخلاص۔",
      note: "حنفی: پہلی دو رکعتوں میں سورت واجب؛ تیسری چوتھی میں صرف فاتحہ یا تسبیح۔"
    },
    ruku: {
      ...AR.ruku,
      urdu: "»اللہ اکبر« کہہ کر جھکیں، ہاتھ گھٹنوں پر انگلیاں کھلی رکھیں، کمر سیدھی، سر کمر کے برابر، نظریں قدموں پر؛ تین بار تسبیح پڑھ کر اطمینان سے کھڑے ہوں۔",
      note: "حنفی: رکوع میں انگلیوں کا خم اور نظر قدموں پر؛ اطمینان واجب ہے۔"
    },
    qawmah: {
      ...AR.qawmah,
      urdu: "رکوع سے اٹھتے ہوئے »سمع اللہ لمن حمدہ« کہیں، پھر سیدھے کھڑے ہو کر »ربنا ولک الحمد حمدا کثیرا طیبا مبارکا فیہ«؛ ہاتھ چھوڑ دیں۔",
      note: "حنفی: قومہ میں رفع یدین نہیں؛ مقتدی »ربنا لک الحمد« کہے۔"
    },
    sujud: {
      ...AR.sujud,
      urdu: "»اللہ اکبر« کہہ کر سجدہ کریں: پیشانی و ناک، دونوں ہتھیلیاں، گھٹنے اور پاؤں کی انگلیاں زمین پر؛ بازو پہلوؤں سے الگ اور پیٹ رانوں سے الگ رکھیں؛ تین بار تسبیح۔",
      note: "حنفی: پیشانی اور ناک دونوں زمین پر؛ سجدہ زمین پر ہوتا ہے۔"
    },
    jalsa: {
      ...AR.jalsa,
      urdu: "پہلے سجدے سے سر اٹھا کر بایاں پاؤں بچھا کر اُس پر بیٹھیں (دایاں کھڑا)، اطمینان سے دو بار »رب اغفر لی« کہیں، پھر دوسرا سجدہ کریں۔",
      note: "حنفی: جلسہ میں بایاں پاؤں بچھا کر بیٹھنا سنت؛ اطمینان واجب۔"
    },
    sujud2: {
      ...AR.sujud,
      urdu: "دوبارہ »اللہ اکبر« کہہ کر سجدہ کریں اور تین بار تسبیح پڑھیں۔ دوسرے سجدے سے رکعت مکمل ہوتی ہے؛ اگلی رکعت کے لیے »اللہ اکبر« کہہ کر کھڑے ہوں۔",
      note: "حنفی: ہر رکعت میں دو سجدے فرض ہیں۔"
    },
    tashahhud: {
      ...AR.tashahhud,
      urdu: "ہر دو رکعت کے بعد قعدہ: بایاں پاؤں بچھا کر بیٹھیں، ہاتھ رانوں پر؛ »اشھد ان لا الہ الا اللہ« پر شہادت کی انگلی اٹھائیں اور »اللہ« پر گرا دیں۔",
      note: "حنفی: تشہد میں شہادت کی انگلی صرف »اللہ« پر اٹھائیں؛ پہلے قعدے میں صرف تشہد۔"
    },
    durood: {
      ...AR.durood,
      urdu: "آخری قعدے میں تشہد کے بعد درودِ ابراہیمی پڑھیں — پہلا حصہ »اللھم صلِّ« اور دوسرا »اللھم بارک«۔",
      note: "حنفی: آخری قعدے میں درود پڑھنا سنت مؤکدہ ہے۔"
    },
    dua: {
      ...AR.dua,
      urdu: "درود کے بعد دعائے ماثورہ پڑھیں؛ سلام سے پہلے دعا قبولیت کا وقت ہے۔",
      note: "حنفی: سلام سے پہلے دعا مانگنا مسنون ہے، واجب نہیں۔"
    },
    salam: {
      ...AR.salam,
      urdu: "پہلے دائیں اور پھر بائیں طرف منہ پھیر کر سلام کہیں؛ دونوں سلام واجب ہیں۔",
      note: "حنفی: دو سلام واجب؛ تیسرا سلام روایت میں نہیں۔"
    }
  },

  "ahle-hadith": {
    niyyah: {
      ...AR.niyyah,
      urdu: "قبلہ رخ کھڑے ہو کر دل میں نماز کا ارادہ کریں؛ نیت کا مقام دل ہے، زبان کے الفاظ لازم نہیں۔",
      note: "اہلِ حدیث: نیت صرف دل کا ارادہ ہے، الفاظ لازم نہیں۔"
    },
    takbir: {
      ...AR.takbir,
      urdu: "دونوں ہاتھ کندھوں کے برابر (یا کانوں تک) اٹھائیں، پھر »اللہ اکبر« کہہ کر دایاں ہاتھ بائیں پر سینے پر باندھیں۔",
      note: "اہلِ حدیث: رفع یدین کندھوں تک، پھر ہاتھ سینے پر۔"
    },
    qiyam: {
      ...AR.sana,
      urdu: "سینے پر دایاں ہاتھ بائیں کلائی اور ساعد پر رکھیں، نظر سجدہ گاہ پر رکھیں اور ثناء پڑھیں۔",
      note: "اہلِ حدیث: ہاتھ سینے پر؛ رکوع و قومہ میں رفع یدین۔"
    },
    taawwudh: {
      ...AR.taawwudh,
      urdu: "ثناء کے بعد »اعوذ باللہ…« اور »بسم اللہ…« پڑھیں، پھر فاتحہ شروع کریں۔",
      note: "اہلِ حدیث: تعوذ پہلی رکعت میں، تسمیہ ہر رکعت میں؛ آہستہ۔"
    },
    fatiha: {
      ...AR.fatiha,
      urdu: "سورۃ الفاتحہ پڑھیں اور آخر میں »آمین« کہیں۔",
      note: "اہلِ حدیث: امام اور مقتدی دونوں فاتحہ پڑھتے ہیں؛ جہری نماز میں آمین بلند۔"
    },
    surah: {
      ...AR.surah,
      urdu: "پہلی دو رکعتوں میں فاتحہ کے بعد کوئی سورت پڑھیں — مثلاً سورۃ الاخلاص۔",
      note: "اہلِ حدیث: ہر رکعت میں فاتحہ، پہلی دو میں مزید سورت۔"
    },
    ruku: {
      ...AR.ruku,
      urdu: "ہاتھ گھٹنوں پر انگلیاں کھلی رکھیں، کمر اور سر ایک سطح پر، بازو پہلوؤں سے الگ؛ تین بار »سبحان ربی العظیم« پڑھیں۔",
      note: "اہلِ حدیث: رکوع میں کمر سیدھی اور سر کمر کے برابر۔"
    },
    qawmah: {
      ...AR.qawmah,
      urdu: "رکوع سے اٹھتے ہوئے رفع یدین کریں، »سمع اللہ لمن حمدہ« کہیں، پھر کھڑے ہو کر »ربنا ولک الحمد حمدا کثیرا طیبا مبارکا فیہ«۔",
      note: "اہلِ حدیث: قومہ میں رفع یدین اور »ربنا ولک الحمد«۔"
    },
    sujud: {
      ...AR.sujud,
      urdu: "سات اعضاء پر سجدہ کریں: پیشانی و ناک، دونوں ہتھیلیاں، دونوں گھٹنے اور پاؤں کی انگلیاں؛ کہنیاں زمین سے اٹھی اور بازو پہلوؤں سے دور رہیں؛ تین بار تسبیح۔",
      note: "اہلِ حدیث: سجدہ سات اعضاء پر؛ بازو زمین سے الگ رکھے جاتے ہیں۔"
    },
    jalsa: {
      ...AR.jalsa,
      urdu: "دونوں سجدوں کے درمیان اطمینان سے بیٹھیں، دو بار »رب اغفر لی« کہیں، پھر دوسرا سجدہ کریں۔",
      note: "اہلِ حدیث: جلسہ میں اطمینان واجب؛ بایاں پاؤں بچھا کر بیٹھیں۔"
    },
    sujud2: {
      ...AR.sujud,
      urdu: "دوسرا سجدہ کریں اور تین بار تسبیح پڑھیں؛ پھر اگلی رکعت کے لیے کھڑے ہوں۔",
      note: "اہلِ حدیث: ہر رکعت میں دو سجدے، دونوں میں اطمینان۔"
    },
    tashahhud: {
      ...AR.tashahhud,
      urdu: "ہر قعدے میں بیٹھ کر تشہد پڑھیں: دایاں ہاتھ ران پر، شہادت کی انگلی سے اشارہ کریں۔",
      note: "اہلِ حدیث: ہر قعدے میں تشہد اور انگلی کا اشارہ۔"
    },
    durood: {
      ...AR.durood,
      urdu: "آخری قعدے میں تشہد کے بعد درودِ ابراہیمی پڑھیں۔",
      note: "اہلِ حدیث: درود کے بعد دعا، پھر سلام۔"
    },
    dua: {
      ...AR.dua,
      urdu: "درود کے بعد مسنون دعا پڑھیں — مثلاً »اللھم انی ظلمت نفسی…« — پھر سلام پھیریں۔",
      note: "اہلِ حدیث: درود کے بعد کوئی بھی مسنود دعا پڑھی جا سکتی ہے۔"
    },
    salam: {
      ...AR.salam,
      urdu: "پہلے دائیں اور پھر بائیں طرف منہ پھیر کر »السلام علیکم ورحمۃ اللہ« کہیں۔",
      note: "اہلِ حدیث: دو سلام؛ رخ کافی مڑتا ہے۔"
    }
  },

  jafari: {
    niyyah: {
      ...AR.niyyah,
      urdu: "قبلہ رخ کھڑے ہو کر اللہ کی قربت کے لیے نماز کا ارادہ کریں؛ زبان سے کہنا مستحب ہے۔",
      note: "جعفری: نیت میں قربتِ الٰہی کا ارادہ شرط ہے؛ الفاظ مستحب۔"
    },
    takbir: {
      ...AR.takbir,
      urdu: "دونوں ہاتھ کانوں کے برابر اٹھائیں (ہتھیلیاں قبلہ رخ) اور »اللہ اکبر« کہیں؛ پھر ہاتھ نیچے لٹکا دیں۔",
      note: "جعفری: قیام میں مرد کے ہاتھ پہلوؤں پر لٹکے رہتے ہیں (عورتیں سینے پر)۔"
    },
    qiyam: {
      ...AR.wajjahtu,
      urdu: "ہاتھ پہلوؤں پر، نظر سجدہ گاہ پر، پاؤں چار انگلیوں کے فاصلے پر؛ قیام میں »وجہت« پڑھیں۔",
      note: "جعفری: قیام میں ہاتھ پہلوؤں پر؛ »وجہت« کے بعد تعوذ و تسمیہ۔"
    },
    taawwudh: {
      ...AR.taawwudh,
      urdu: "»اعوذ باللہ من الشیطان الرجیم« پھر »بسم اللہ الرحمن الرحیم« پڑھیں؛ پہلی دو رکعتوں میں بلند آواز سے۔",
      note: "جعفری: تعوذ و تسمیہ ہر رکعت میں؛ جہری نماز میں بلند۔"
    },
    fatiha: {
      ...AR.fatiha,
      urdu: "سورۃ الحمد مکمل پڑھیں، پھر کوئی سورت پڑھیں۔",
      note: "جعفری: مقتدی بھی حمد و سورت آہستہ پڑھتا ہے۔"
    },
    surah: {
      ...AR.surah,
      urdu: "پہلی دو رکعتوں میں حمد کے بعد مکمل سورت پڑھیں؛ تیسری چوتھی میں حمد یا تسبیحات اربعہ۔",
      note: "جعفری: پہلی دو رکعتوں میں حمد کے بعد مکمل سورت۔"
    },
    ruku: {
      ...AR.rukuShia,
      urdu: "ہاتھ گھٹنوں پر، کمر سیدھی، سر کمر کے برابر؛ »اللہ اکبر« کہہ کر جھکیں اور تین بار تسبیح پڑھیں؛ جسم ساکن رہے۔",
      note: "جعفری: رکوع میں »سبحان ربی العظیم وبحمده« تین بار؛ اطمینان واجب۔"
    },
    qawmah: {
      ...AR.qawmahShia,
      urdu: "رکوع سے سیدھے کھڑے ہوں، ہاتھ پہلوؤں پر؛ »سمع اللہ لمن حمده« پھر »الحمد للہ رب العالمین«۔",
      note: "جعفری: قومہ میں »سمع اللہ لمن حمده«؛ پھر سجدہ۔",
      /* Both halves have a matching published recording, so this wording is
         read from human audio instead of the device voice. */
      audioId: "qawmahShia"
    },
    sujud: {
      ...AR.sujudShia,
      urdu: "سجدہ مہر (خاک) یا زمین پر کریں: پیشانی مہر کے وسط پر، ہاتھ کانوں کے برابر، گھٹنے اور انگلیاں زمین پر؛ تین بار تسبیح۔",
      note: "جعفری: پیشانی اُس چیز پر سجدہ کرتی ہے جو زمین کی جنس سے ہو (مہر/پتھر)۔"
    },
    jalsa: {
      ...AR.jalsaShia,
      urdu: "دونوں سجدوں کے درمیان اطمینان سے بیٹھیں — دونوں پاؤں پر — اور »استغفر اللہ ربی و اتوب الیہ« کہیں۔",
      note: "جعفری: جلسہ میں اطمینان واجب؛ دونوں پاؤں پر بیٹھیں۔"
    },
    sujud2: {
      ...AR.sujudShia,
      urdu: "دوسرا سجدہ کریں اور تین بار تسبیح پڑھیں؛ پھر اگلی رکعت کے لیے کھڑے ہوں۔",
      note: "جعفری: ہر رکعت میں دو سجدے، درمیان میں جلسہ۔"
    },
    tashahhud: {
      ...AR.tashahhudShia,
      urdu: "قعدے میں تشہد پڑھیں: دونوں پاؤں پر بیٹھیں، ہاتھ رانوں پر؛ شہادت کے وقت انگلی کا اشارہ مستحب ہے۔",
      note: "جعفری: قعدہ ہر دو رکعت کے بعد؛ دوسری رکعت کے قعدے میں صرف تشہد۔"
    },
    durood: {
      ...AR.duroodShia,
      urdu: "تشہد کے بعد درود پڑھیں، پھر سلام پھیریں۔",
      note: "جعفری: تشہد کے بعد درود، پھر سلام۔"
    },
    dua: {
      ...AR.duaShia,
      urdu: "سلام سے پہلے دعا مانگیں؛ قنوت دوسری رکعت میں رکوع سے پہلے مسنون ہے۔",
      note: "جعفری: سلام سے پہلے دعا؛ قنوت دوسری رکعت میں (رکوع سے پہلے)۔"
    },
    salam: {
      ...AR.salamShia,
      urdu: "آخری قعدے میں تشہد و درود کے بعد ایک سلام پھیریں؛ پھر تین بار »اللہ اکبر« اور تعقیبات۔",
      note: "جعفری: سلام ایک بار واجب؛ اس کے بعد تکبیر و تعقیبات۔"
    }
  }
};

/** Resolves the shared action list into one method's complete guide. */
export function salahStepsFor(fiqh, baseSteps) {
  const key = SALAH_BY_FIQH[fiqh] ? fiqh : "hanafi";
  return baseSteps.map(step => {
    const m = SALAH_BY_FIQH[key][step.id] || {};
    const arabic = m.ar || step.arabic;
    return {
      ...step,
      arabic,
      translit: m.translit || step.translit,
      ur: m.ur || "",
      en: m.en || "",
      sr: m.sr || "",
      urdu: m.urdu || step.urdu,
      note: m.note || (step.fiqh && step.fiqh[key]) || "",
      audioId: m.audioId || step.audioId,
      /* A method wording only falls back to the device voice when no
         recording of that exact wording exists. */
      methodArabic: Boolean(m.ar && m.ar !== step.arabic && !m.audioId)
    };
  });
}

/** The method notes that used to live on the shared steps, kept for fallbacks. */
export const SALAH_METHOD_IDS = Object.keys(SALAH_BY_FIQH);
