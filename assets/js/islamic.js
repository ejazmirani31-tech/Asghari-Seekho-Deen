/* Islamic content added to the app: 99 Names of Allah, names and titles of
   Prophet Muhammad ﷺ, Islamic stories, masnoon duas and the Ramadan calendar.
   These are only the defaults — the admin panel edits the copies saved in the
   app state, so changes appear immediately without a new app build. */

const ASMA_RAW = [
  ["الرَّحْمَٰنُ", "بے حد رحم فرمانے والا", "The Most Compassionate"],
  ["الرَّحِيمُ", "نہایت رحم والا", "The Most Merciful"],
  ["الْمَلِكُ", "حقیقی بادشاہ", "The King"],
  ["الْقُدُّوسُ", "ہر عیب سے پاک", "The Most Holy"],
  ["السَّلَامُ", "سلامتی دینے والا", "The Source of Peace"],
  ["الْمُؤْمِنُ", "امان دینے والا", "The Guarantor of Faith"],
  ["الْمُهَيْمِنُ", "نگہبانی کرنے والا", "The Guardian"],
  ["الْعَزِيزُ", "سب پر غالب", "The Almighty"],
  ["الْجَبَّارُ", "زبردست، مصلح", "The Compeller"],
  ["الْمُتَكَبِّرُ", "بڑائی والا", "The Supreme"],
  ["الْخَالِقُ", "پیدا کرنے والا", "The Creator"],
  ["الْبَارِئُ", "وجود بخش نے والا", "The Originator"],
  ["الْمُصَوِّرُ", "صورت بنانے والا", "The Fashioner"],
  ["الْغَفَّارُ", "بہت بخشنے والا", "The Ever-Forgiving"],
  ["الْقَهَّارُ", "سب پر قابو رکھنے والا", "The All-Prevailing"],
  ["الْوَهَّابُ", "بے مانگے عطا کرنے والا", "The Bestower"],
  ["الرَّزَّاقُ", "رزق دینے والا", "The Provider"],
  ["الْفَتَّاحُ", "راستے کھولنے والا", "The Opener"],
  ["الْعَلِيمُ", "ہر چیز جاننے والا", "The All-Knowing"],
  ["الْقَابِضُ", "تنگ کرنے والا", "The Withholder"],
  ["الْبَاسِطُ", "کشادگی دینے والا", "The Extender"],
  ["الْخَافِضُ", "پست کرنے والا", "The Abaser"],
  ["الرَّافِعُ", "بلند کرنے والا", "The Exalter"],
  ["الْمُعِزُّ", "عزت دینے والا", "The Giver of Honour"],
  ["الْمُذِلُّ", "ذلت دینے والا", "The Giver of Dishonour"],
  ["السَّمِيعُ", "ہر آواز سننے والا", "The All-Hearing"],
  ["الْبَصِيرُ", "ہر چیز دیکھنے والا", "The All-Seeing"],
  ["الْحَكَمُ", "حقیقی فیصلہ کرنے والا", "The Judge"],
  ["الْعَدْلُ", "کامل انصاف والا", "The Just"],
  ["اللَّطِيفُ", "باریک بین، مہربان", "The Subtle One"],
  ["الْخَبِيرُ", "ہر بات سے باخبر", "The All-Aware"],
  ["الْحَلِيمُ", "بردبار", "The Forbearing"],
  ["الْعَظِيمُ", "عظمت والا", "The Magnificent"],
  ["الْغَفُورُ", "بخشنے والا", "The Forgiving"],
  ["الشَّكُورُ", "شکر قبول کرنے والا", "The Appreciative"],
  ["الْعَلِيُّ", "سب سے بلند", "The Most High"],
  ["الْكَبِيرُ", "سب سے بڑا", "The Most Great"],
  ["الْحَفِيظُ", "حفاظت کرنے والا", "The Preserver"],
  ["الْمُقِيتُ", "روزی پہنچانے والا", "The Sustainer"],
  ["الْحَسِيبُ", "حساب لینے والا", "The Reckoner"],
  ["الْجَلِيلُ", "بزرگی والا", "The Majestic"],
  ["الْكَرِيمُ", "کرم فرمانے والا", "The Generous"],
  ["الرَّقِيبُ", "ہر وقت نگہبان", "The Watchful"],
  ["الْمُجِيبُ", "دعا قبول کرنے والا", "The Responsive"],
  ["الْوَاسِعُ", "وسعت والا", "The All-Encompassing"],
  ["الْحَكِيمُ", "حکمت والا", "The Wise"],
  ["الْوَدُودُ", "محبت کرنے والا", "The Loving"],
  ["الْمَجِيدُ", "بزرگی و شان والا", "The Glorious"],
  ["الْبَاعِثُ", "قبروں سے اٹھانے والا", "The Resurrector"],
  ["الشَّهِيدُ", "ہر چیز پر گواہ", "The Witness"],
  ["الْحَقُّ", "سچا، حق", "The Truth"],
  ["الْوَكِيلُ", "کارساز و بھروسہ", "The Trustee"],
  ["الْقَوِيُّ", "طاقتور", "The Strong"],
  ["الْمَتِينُ", "مضبوط", "The Firm"],
  ["الْوَلِيُّ", "دوست و مددگار", "The Protecting Friend"],
  ["الْحَمِيدُ", "ہر تعریف کا مستحق", "The Praiseworthy"],
  ["الْمُحْصِي", "ہر چیز گننے والا", "The Counter"],
  ["الْمُبْدِئُ", "پہلی بار پیدا کرنے والا", "The Originator"],
  ["الْمُعِيدُ", "دوبارہ پیدا کرنے والا", "The Restorer"],
  ["الْمُحْيِي", "زندگی دینے والا", "The Giver of Life"],
  ["الْمُمِيتُ", "موت دینے والا", "The Bringer of Death"],
  ["الْحَيُّ", "ہمیشہ زندہ", "The Ever-Living"],
  ["الْقَيُّومُ", "خود قائم، سب کو قائم رکھنے والا", "The Self-Subsisting"],
  ["الْوَاجِدُ", "اپنی مرضی سے پانے والا", "The Finder"],
  ["الْمَاجِدُ", "بزرگی والا", "The Noble"],
  ["الْوَاحِدُ", "ایک", "The One"],
  ["الْأَحَدُ", "یکتا", "The Unique"],
  ["الصَّمَدُ", "بے نیاز", "The Eternal"],
  ["الْقَادِرُ", "قدرت رکھنے والا", "The Able"],
  ["الْمُقْتَدِرُ", "کامل قدرت والا", "The Omnipotent"],
  ["الْمُقَدِّمُ", "آگے کرنے والا", "The Expediter"],
  ["الْمُؤَخِّرُ", "پیچھے کرنے والا", "The Delayer"],
  ["الْأَوَّلُ", "سب سے پہلے", "The First"],
  ["الْآخِرُ", "سب کے بعد", "The Last"],
  ["الظَّاهِرُ", "ظاہر", "The Manifest"],
  ["الْبَاطِنُ", "پوشیدہ", "The Hidden"],
  ["الْوَالِي", "مالک و منتظم", "The Governor"],
  ["الْمُتَعَالِي", "بلند و برتر", "The Self-Exalted"],
  ["الْبَرُّ", "نیکی و بھلائی والا", "The Source of Goodness"],
  ["التَّوَّابُ", "توبہ قبول کرنے والا", "The Acceptor of Repentance"],
  ["الْمُنْتَقِمُ", "ظالموں سے انتقام لینے والا", "The Avenger"],
  ["الْعَفُوُّ", "معاف کرنے والا", "The Pardoner"],
  ["الرَّءُوفُ", "شفقت کرنے والا", "The Compassionate"],
  ["مَالِكُ الْمُلْكِ", "مملکت کا مالک", "The Owner of Sovereignty"],
  ["ذُو الْجَلَالِ وَالْإِكْرَامِ", "عظمت و کرم والا", "The Lord of Majesty and Generosity"],
  ["الْمُقْسِطُ", "انصاف کرنے والا", "The Equitable"],
  ["الْجَامِعُ", "جمع کرنے والا", "The Gatherer"],
  ["الْغَنِيُّ", "بے نیاز", "The Self-Sufficient"],
  ["الْمُغْنِي", "غنی کرنے والا", "The Enricher"],
  ["الْمَانِعُ", "روکنے والا", "The Withholder"],
  ["الضَّارُّ", "نقصان پہنچانے والا", "The Distresser"],
  ["النَّافِعُ", "نفع پہنچانے والا", "The Benefactor"],
  ["النُّورُ", "نور", "The Light"],
  ["الْهَادِي", "ہدایت دینے والا", "The Guide"],
  ["الْبَدِيعُ", "بے مثال پیدا کرنے والا", "The Incomparable Originator"],
  ["الْبَاقِي", "ہمیشہ باقی رہنے والا", "The Everlasting"],
  ["الْوَارِثُ", "سب کا وارث", "The Inheritor"],
  ["الرَّشِيدُ", "سیدھا راستہ دکھانے والا", "The Guide to the Right Path"],
  ["الصَّبُورُ", "بہت صبر کرنے والا", "The Patient"]
];

export const ASMA_DEFAULTS = ASMA_RAW.map(([ar, ur, en], i) => ({
  id: `asma-${i + 1}`, no: i + 1, ar, ur, en
}));

const PROPHET_RAW = [
  ["مُحَمَّدٌ", "بہت زیادہ تعریف کیے جانے والا", "The Praised One"],
  ["أَحْمَدُ", "سب سے زیادہ تعریف کرنے والا", "The Most Praiseworthy"],
  ["الْمُصْطَفَىٰ", "چنیدہ، منتخب", "The Chosen One"],
  ["الْمُجْتَبَىٰ", "منتخب کیا گیا", "The Selected One"],
  ["حَبِيبُ اللَّهِ", "اللہ کا محبوب", "The Beloved of Allah"],
  ["خَاتَمُ النَّبِيِّينَ", "نبیوں کی مہر، آخری نبی", "The Seal of the Prophets"],
  ["رَحْمَةٌ لِّلْعَالَمِينَ", "تمام جہانوں کے لیے رحمت", "Mercy to the Worlds"],
  ["سَيِّدُ الْمُرْسَلِينَ", "رسولوں کے سردار", "The Master of the Messengers"],
  ["إِمَامُ الْمُتَّقِينَ", "متقیوں کے امام", "The Leader of the Pious"],
  ["طٰهٰ", "پاکیزہ، ہدایت دینے والا", "Ta-Ha"],
  ["يٰسٓ", "اے سردارِ کائنات", "Ya-Sin"],
  ["الْمُزَّمِّلُ", "چادر اوڑھنے والا", "The Enshrouded One"],
  ["الْمُدَّثِّرُ", "چادر لپیٹنے والا", "The Cloaked One"],
  ["عَبْدُ اللَّهِ", "اللہ کا بندہ", "The Servant of Allah"],
  ["الْأَمِينُ", "امانت دار", "The Trustworthy"],
  ["الصَّادِقُ", "سچا", "The Truthful"],
  ["الْمُصَدِّقُ", "تصدیق کرنے والا", "The Confirmer"],
  ["الْبَشِيرُ", "خوشخبری دینے والا", "The Bearer of Glad Tidings"],
  ["النَّذِيرُ", "ڈرانے والا", "The Warner"],
  ["سِرَاجٌ مُّنِيرٌ", "روشن چراغ", "The Luminous Lamp"],
  ["الشَّاهِدُ", "گواہ", "The Witness"],
  ["الْمُبَشِّرُ", "بشارت دینے والا", "The Announcer of Good News"],
  ["الدَّاعِي", "اللہ کی طرف بلانے والا", "The Caller to Allah"],
  ["نَبِيُّ الرَّحْمَةِ", "رحمت والے نبی", "The Prophet of Mercy"],
  ["نَبِيُّ الْمَلْحَمَةِ", "لڑائیوں کا نبی", "The Prophet of Battles"],
  ["حَبِيبُ الرَّحْمَٰنِ", "رحمان کا محبوب", "The Beloved of the Most Merciful"],
  ["الطَّيِّبُ", "پاکیزہ", "The Pure"],
  ["الطَّاهِرُ", "پاک", "The Clean"],
  ["الْمَاحِي", "مٹانے والا", "The Eraser"],
  ["الْعَاقِبُ", "سب کے بعد آنے والا", "The Last in Succession"],
  ["الْحَاشِرُ", "جمع کرنے والا", "The Gatherer"],
  ["الْمُقَفِّي", "سب کے بعد مبعوث ہونے والا", "The One Who Follows"],
  ["نَبِيُّ التَّوْبَةِ", "توبہ کے نبی", "The Prophet of Repentance"],
  ["صَاحِبُ الشَّفَاعَةِ", "شفاعت کرنے والا", "The Owner of Intercession"],
  ["صَاحِبُ الْوَسِيلَةِ", "وسیلے والا", "The Owner of the Wasilah"],
  ["صَاحِبُ الْمَقَامِ الْمَحْمُودِ", "محمود مقام والا", "The Owner of the Praised Station"],
  ["الْقَاسِمُ", "تقسیم کرنے والا", "The Distributor"],
  ["الْهَادِي", "ہدایت دینے والا", "The Guide"],
  ["مَحْمُودٌ", "تعریف کیا گیا", "The Praised"],
  ["الْكَامِلُ", "کامل", "The Perfect"],
  ["الْفَاتِحُ", "کھولنے والا", "The Opener"],
  ["الْعُرْوَةُ الْوُثْقَىٰ", "مضبوط رسی", "The Firm Handle"],
  ["الْمِصْبَاحُ", "چراغ", "The Lamp"],
  ["الْهَادِي إِلَى الْخَيْرِ", "بھلائی کی طرف ہدایت دینے والا", "The Guide to Goodness"],
  ["الْمُذَكِّرُ", "یاد دہانی کرانے والا", "The Reminder"],
  ["الْمَنْصُورُ", "مدد کیا گیا", "The Aided One"],
  ["الْأَمِينُ عَلَى الْوَحْيِ", "وحی کا امین", "The Trustee of Revelation"]
];

export const PROPHET_DEFAULTS = PROPHET_RAW.map(([ar, ur, en], i) => ({
  id: `prophet-${i + 1}`, no: i + 1, ar, ur, en
}));

export const STORY_DEFAULTS = [
  {
    id: "story-adam",
    title: "حضرت آدم علیہ السلام — پہلے انسان",
    ar: "وَعَلَّمَ آدَمَ الْأَسْمَاءَ كُلَّهَا ثُمَّ عَرَضَهُمْ عَلَى الْمَلَائِكَةِ",
    ur: "اللہ تعالیٰ نے حضرت آدم علیہ السلام کو اپنے ہاتھ سے پیدا فرمایا، انہیں نام سکھائے اور فرشتوں کو انہیں سجدہ کرنے کا حکم دیا۔ ابلیس نے تکبر کیا اور سجدہ نہ کیا، اس لیے وہ مردود ہو گیا۔ حضرت آدم اور حضرت حوا کو جنت میں رکھا گیا، مگر شیطان کے بہکاوے سے ایک درخت کے قریب جا کر انہیں جنت سے نکالا گیا۔ انہوں نے توبہ کی تو اللہ نے انہیں معاف فرما دیا اور زمین پر خلافت عطا کی۔ یہ واقعہ سکھاتا ہے کہ غلطی کے بعد سچی توبہ بندے کو اللہ سے قریب کر دیتی ہے۔",
    en: "Allah created Adam with His own hands, taught him the names of all things, and commanded the angels to prostrate before him. Iblis refused out of arrogance and was cast away. Adam and Hawwa were placed in Paradise, but Satan deceived them into approaching a forbidden tree, and they were sent to the earth. They turned to Allah in sincere repentance, and He forgave them and made them His vicegerents on earth. The story teaches that sincere repentance after a mistake brings a servant closer to Allah."
  },
  {
    id: "story-nuh",
    title: "حضرت نوح علیہ السلام — کشتی اور طوفان",
    ar: "وَاصْنَعِ الْفُلْكَ بِأَعْيُنِنَا وَوَحْيِنَا",
    ur: "حضرت نوح علیہ السلام نے اپنی قوم کو تقریباً نو سو پچاس سال اللہ کی طرف بلایا، مگر اکثر لوگوں نے تکبر سے انکار کیا۔ اللہ کے حکم سے انہوں نے کشتی بنائی اور ایمان والوں کو اس میں سوار کیا۔ پھر آسمان سے پانی برسا اور زمین سے چشمے پھوٹ پڑے، اور طوفان نے سرکش قوم کو ڈبو دیا۔ حضرت نوح کا بیٹا بھی انکار کر کے ہلاک ہوا، کیونکہ نجات ایمان اور عمل پر ہے، رشتے داری پر نہیں۔ کشتی ایک نشانی ہے کہ اللہ اپنے ایمان والے بندوں کو ہر حال میں بچا لیتا ہے۔",
    en: "Prophet Nuh called his people to Allah for about nine hundred and fifty years, but most of them rejected him in arrogance. By Allah's command he built the ark and carried the believers aboard. The skies poured down rain and the earth burst forth with springs, and the flood drowned the rebellious nation. Even his own son perished because he refused to believe, showing that salvation rests on faith and obedience, not on family ties. The ark remains a sign that Allah saves His believing servants in every trial."
  },
  {
    id: "story-ibrahim",
    title: "حضرت ابراہیم علیہ السلام — خانہ کعبہ کے معمار",
    ar: "وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ",
    ur: "حضرت ابراہیم علیہ السلام نے بتوں اور آتش پرست قوم کے خلاف حق کا اعلان کیا، یہاں تک کہ آگ میں ڈالے گئے، مگر اللہ نے آگ کو ٹھنڈا اور سلامتی والا بنا دیا۔ انہوں نے اپنے بیٹے حضرت اسماعیل علیہ السلام کے ساتھ مل کر خانہ کعبہ کی بنیادیں اٹھائیں اور یہ دعا کی کہ اللہ ان کی نسل سے ایک امت مسلمہ پیدا کرے۔ اللہ نے انہیں اپنا خلیل بنایا اور قیامت تک آنے والوں کے لیے امامت عطا کی۔ ان کی زندگی توحید، صبر اور اللہ پر کامل بھروسے کی روشن مثال ہے۔",
    en: "Prophet Ibrahim proclaimed the truth against the idol-worshipping nation and was thrown into a fire, but Allah made the fire cool and safe for him. Together with his son Ismail, he raised the foundations of the Kaaba and prayed that Allah would raise from their descendants a nation devoted to Him. Allah chose him as His close friend and made him an example for later generations. His life is a shining model of pure monotheism, patience and complete trust in Allah."
  },
  {
    id: "story-yusuf",
    title: "حضرت یوسف علیہ السلام — صبر اور حسن کا قصہ",
    ar: "نَحْنُ نَقُصُّ عَلَيْكَ أَحْسَنَ الْقَصَصِ",
    ur: "حضرت یوسف علیہ السلام کو بچپن میں حسد کے باعث کنویں میں پھینک دیا گیا، پھر غلام بنا کر مصر پہنچایا گیا۔ عزیزِ مصر کی بیوی نے انہیں برے کام کی دعوت دی، مگر انہوں نے اللہ کی پناہ مانگی اور قید کو گناہ پر ترجیح دی۔ قید خانے میں بھی انہوں نے توحید کی دعوت جاری رکھی، اور بعد میں اللہ نے انہیں مصر کے خزانوں کا منتظم بنا دیا۔ انہوں نے اپنے بھائیوں اور باپ کو معاف کیا، اور پورا خاندان مصر میں جمع ہو گیا۔ یہ قصہ صبر، عفت اور عفو و درگزر کا بہترین سبق ہے۔",
    en: "Prophet Yusuf was thrown into a well by his jealous brothers as a child and later taken to Egypt as a slave. When the wife of the Egyptian minister invited him to wrongdoing, he sought Allah's protection and chose imprisonment over sin. He continued calling to the oneness of Allah in prison, and later Allah placed the treasures of Egypt in his charge. He forgave his brothers and his father and the whole family were reunited in Egypt. The story is a timeless lesson in patience, chastity and forgiveness."
  },
  {
    id: "story-musa",
    title: "حضرت موسیٰ علیہ السلام — فرعون کے سامنے حق",
    ar: "فَأَوْحَيْنَا إِلَىٰ مُوسَىٰ أَنِ اضْرِب بِّعَصَاكَ الْبَحْرَ",
    ur: "حضرت موسیٰ علیہ السلام کو فرعون کے ظلم کے مقابلے کے لیے بھیجا گیا۔ انہوں نے فرعون کو توحید کی دعوت دی، مگر اس نے تکبر کیا اور اپنی الوہیت کا دعویٰ کیا۔ حضرت موسیٰ نے اپنی عصا ڈالی تو وہ سانپ بن گئی، اور اپنا ہاتھ نکالا تو وہ چمکتا ہوا سفید ہو گیا۔ آخرکار فرعون نے اپنے لشکر کے ساتھ ان کا پیچھا کیا، اور اللہ کے حکم سے سمندر پھٹ گیا، جس میں بنی اسرائیل نجات پا کر گزر گئے اور فرعون کا لشکر غرق ہو گیا۔ یہ واقعہ ظلم کے انجام اور اللہ کی مدد کا واضح مظہر ہے۔",
    en: "Prophet Musa was sent to confront the tyranny of Pharaoh. He invited him to the worship of one Allah, but Pharaoh responded with arrogance and claimed divinity for himself. When Musa threw down his staff it became a serpent, and when he drew out his hand it shone white. At last Pharaoh pursued him with his army, and by Allah's command the sea split open so that the Children of Israel crossed to safety while Pharaoh and his host were drowned. The event clearly shows the end of tyranny and the help of Allah."
  },
  {
    id: "story-yunus",
    title: "حضرت یونس علیہ السلام — مچھلی کے پیٹ میں دعا",
    ar: "لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    ur: "حضرت یونس علیہ السلام اپنی قوم کے انکار پر غصے میں انہیں چھوڑ کر چلے گئے، حالانکہ اللہ کا حکم نہیں تھا۔ وہ کشتی میں سوار ہوئے، اور قرعہ میں ان کا نام نکلا، پھر وہ سمندر میں گرے اور ایک بڑی مچھلی نے انہیں نگل لیا۔ مچھلی کے پیٹ میں اندھیروں کے اندر انہوں نے یہ دعا کی: تیرے سوا کوئی معبود نہیں، تو پاک ہے، میں ظالموں میں سے ہوں۔ اللہ نے انہیں نجات دی اور ان کی قوم کو بھی ایمان کی توفیق عطا کی۔ یہ سبق ہے کہ اللہ کے ہاں مخلص دعا اور اعترافِ خطا سے بڑی سے بڑی مشکل حل ہو جاتی ہے۔",
    en: "Prophet Yunus left his people in anger after they rejected him, before Allah had given him permission. He boarded a ship, the lot fell on him, and he was thrown into the sea where a great fish swallowed him. In the darkness of its belly he called out: There is no god but You, glory be to You, indeed I was among the wrongdoers. Allah saved him and also guided his people to faith. The story teaches that sincere supplication and admission of one's fault can bring relief from the greatest difficulty."
  },
  {
    id: "story-kahf",
    title: "اصحابِ کہف — ایمان کی حفاظت",
    ar: "إِنَّهُمْ فِتْيَةٌ آمَنُوا بِرَبِّهِمْ وَزِدْنَاهُمْ هُدًى",
    ur: "اصحابِ کہف کچھ نوجوان تھے جو بت پرستی کے دور میں اکیلا اللہ ماننے پر قائم رہے۔ جب ظالم حکمران نے انہیں دھمکی دی تو انہوں نے غار میں پناہ لی اور دعا کی: اے ہمارے رب! ہمیں اپنی طرف سے رحمت عطا فرما اور ہمارے کام کو درست کر دے۔ اللہ نے انہیں صدیوں تک غار میں سلا دیا اور جب وہ بیدار ہوئے تو دنیا کو معلوم ہو گیا کہ اللہ کا وعدہ سچا ہے۔ ان کی کہانی ایمان، نوجوانوں کی ہمت اور اللہ پر توکل کا درس دیتی ہے۔",
    en: "The Companions of the Cave were young men who stood firm in the worship of Allah alone during an age of idolatry. When the unjust ruler threatened them, they took refuge in a cave and prayed: Our Lord, grant us mercy from Yourself and guide us to what is right. Allah caused them to sleep for many years, and when they awoke, the world came to know that Allah's promise is true. Their story teaches faith, the courage of youth and reliance upon Allah."
  },
  {
    id: "story-seerah",
    title: "نبی کریم ﷺ کی ولادت — صداقت و امانت کا آغاز",
    ar: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ",
    ur: "نبی کریم ﷺ 12 ربیع الاول کو مکہ مکرمہ میں پیدا ہوئے۔ آپ کے والد کا نام عبداللہ اور والدہ کا نام آمنہ تھا، اور آپ کا نام محمد ﷺ رکھا گیا۔ آپ بچپن ہی سے صادق اور امین کے لقب سے مشہور ہوئے، اور لوگ اپنی امانتیں آپ کے پاس رکھتے تھے۔ چالیس سال کی عمر میں غارِ حرا میں آپ پر وحی نازل ہوئی، اور آپ نے توحید، عدل اور اخلاق کا پیغام پہنچایا۔ آپ کی سیرت قیامت تک انسانیت کے لیے رحمت اور نمونہ ہے۔",
    en: "The Messenger of Allah ﷺ was born in Makkah on the twelfth of Rabi al-Awwal. His father was Abdullah and his mother Aminah, and he was named Muhammad. From childhood he was known as the truthful and trustworthy, and people would leave their valuables with him. At the age of forty, revelation came to him in the cave of Hira, and he carried the message of oneness, justice and good character. His life remains a mercy and an example for humanity until the Day of Judgement."
  }
];

export const DUA_DEFAULTS = [
  {
    id: "dua-waking", title: "جاگنے کی دعا",
    ar: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    ur: "سب تعریف اللہ کے لیے ہے جس نے ہمیں موت کے بعد زندگی دی، اور اسی کی طرف لوٹنا ہے۔",
    en: "All praise is for Allah Who gave us life after death, and to Him is the return.", ref: "بخاری — 6312"
  },
  {
    id: "dua-sleep", title: "سونے کی دعا",
    ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    ur: "اے اللہ! تیرے نام سے میں سوتا ہوں اور جاگتا ہوں۔",
    en: "O Allah, in Your name I die and I live.", ref: "بخاری — 6324"
  },
  {
    id: "dua-before-food", title: "کھانے سے پہلے",
    ar: "بِسْمِ اللَّهِ وَعَلَىٰ بَرَكَةِ اللَّهِ",
    ur: "اللہ کے نام سے اور اللہ ہی کی برکت پر (کھانا شروع کرتا ہوں)۔",
    en: "In the name of Allah and upon the blessing of Allah.", ref: "ابو داؤد — 3767"
  },
  {
    id: "dua-after-food", title: "کھانے کے بعد",
    ar: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    ur: "سب تعریف اللہ کے لیے جو ہمیں کھلایا، پلایا اور مسلمان بنایا۔",
    en: "All praise is for Allah Who fed us, gave us drink and made us Muslims.", ref: "ابو داؤد — 3850"
  },
  {
    id: "dua-leaving-home", title: "گھر سے نکلنے کی دعا",
    ar: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    ur: "اللہ کے نام سے، میں نے اللہ پر بھروسہ کیا، اور کوئی طاقت و قوت اللہ کی توفیق کے بغیر نہیں۔",
    en: "In the name of Allah, I place my trust in Allah; there is no might nor power except with Allah.", ref: "ابو داؤد — 5095"
  },
  {
    id: "dua-entering-home", title: "گھر میں داخل ہونے کی دعا",
    ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلَجِ وَخَيْرَ الْمَخْرَجِ",
    ur: "اے اللہ! میں تجھ سے داخل ہونے اور نکلنے کی بھلائی مانگتا ہوں۔",
    en: "O Allah, I ask You for the best of entrances and the best of exits.", ref: "ابو داؤد — 5096"
  },
  {
    id: "dua-toilet", title: "بیت الخلا میں داخل ہونے سے پہلے",
    ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
    ur: "اے اللہ! میں ناپاک جنوں سے تیری پناہ مانگتا ہوں۔",
    en: "O Allah, I seek refuge with You from all evil and impure beings.", ref: "بخاری — 142"
  },
  {
    id: "dua-after-toilet", title: "بیت الخلا سے نکلنے کے بعد",
    ar: "غُفْرَانَكَ",
    ur: "اے اللہ! میں تیری بخشش چاہتا ہوں۔",
    en: "O Allah, I seek Your forgiveness.", ref: "ابو داؤد — 30"
  },
  {
    id: "dua-sneeze", title: "چھینک آنے پر",
    ar: "الْحَمْدُ لِلَّهِ",
    ur: "سب تعریف اللہ کے لیے ہے۔ (سننے والا کہے: يرحمك الله)",
    en: "All praise is for Allah. (The listener says: May Allah have mercy on you.)", ref: "بخاری — 6224"
  },
  {
    id: "dua-distress", title: "پریشانی اور غم کی دعا",
    ar: "لَا إِلَٰهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ",
    ur: "اللہ کے سوا کوئی معبود نہیں، وہ عظمت والا اور بردبار ہے؛ اللہ کے سوا کوئی معبود نہیں، وہ عظیم عرش کا رب ہے۔",
    en: "There is no god but Allah, the Mighty, the Forbearing; there is no god but Allah, Lord of the Mighty Throne.", ref: "بخاری — 6345"
  },
  {
    id: "dua-anxiety", title: "ہم و غم سے پناہ",
    ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ",
    ur: "اے اللہ! میں فکر، غم، کمزوری اور سستی سے تیری پناہ مانگتا ہوں۔",
    en: "O Allah, I seek refuge with You from worry, grief, weakness and laziness.", ref: "بخاری — 6369"
  },
  {
    id: "dua-debt", title: "قرض سے نجات کی دعا",
    ar: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    ur: "اے اللہ! مجھے اپنے حلال سے کافی کر دے اور اپنے فضل سے دوسروں سے بے نیاز کر دے۔",
    en: "O Allah, suffice me with what You have made lawful and free me from dependence on anyone besides You.", ref: "ترمذی — 3563"
  },
  {
    id: "dua-knowledge", title: "علم میں اضافے کی دعا",
    ar: "رَبِّ زِدْنِي عِلْمًا",
    ur: "اے میرے رب! میرے علم میں اضافہ فرما۔",
    en: "My Lord, increase me in knowledge.", ref: "قرآن — طٰہٰ 114"
  },
  {
    id: "dua-parents", title: "والدین کے لیے دعا",
    ar: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    ur: "اے میرے رب! ان دونوں پر رحم فرما جیسے انہوں نے بچپن میں مجھے پالا۔",
    en: "My Lord, have mercy on them as they raised me when I was small.", ref: "قرآن — بنی اسرائیل 24"
  },
  {
    id: "dua-travel", title: "سفر کی دعا",
    ar: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
    ur: "پاک ہے وہ ذات جس نے یہ سواری ہمارے لیے مسخر کی، ورنہ ہم اس کے قابو میں نہ آ سکتے تھے، اور بے شک ہم اپنے رب کی طرف لوٹنے والے ہیں۔",
    en: "Glory to Him Who has subjected this to us, though we could never have subdued it, and indeed to our Lord we shall return.", ref: "مسلم — 1342"
  },
  {
    id: "dua-masjid-in", title: "مسجد میں داخل ہونے کی دعا",
    ar: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    ur: "اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔",
    en: "O Allah, open for me the doors of Your mercy.", ref: "مسلم — 713"
  },
  {
    id: "dua-masjid-out", title: "مسجد سے نکلنے کی دعا",
    ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    ur: "اے اللہ! میں تجھ سے تیرے فضل کا سوال کرتا ہوں۔",
    en: "O Allah, I ask You from Your bounty.", ref: "مسلم — 713"
  },
  {
    id: "dua-rain", title: "بارش کی دعا",
    ar: "اللَّهُمَّ صَيِّبًا نَافِعًا",
    ur: "اے اللہ! اسے نفع بخش بارش بنا دے۔",
    en: "O Allah, make it a beneficial rain.", ref: "بخاری — 1032"
  },
  {
    id: "dua-after-adhan", title: "اذان کے بعد کی دعا",
    ar: "اللَّهُمَّ رَبَّ هَٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلَاةِ الْقَائِمَةِ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِهِ",
    ur: "اے اللہ! اے اس کامل پکار اور قائم نماز کے رب! محمد ﷺ اور ان کی آل پر رحمت نازل فرما۔",
    en: "O Allah, Lord of this perfect call and established prayer, send blessings upon Muhammad and his family.", ref: "بخاری — 614"
  },
  {
    id: "dua-istighfar", title: "سید الاستغفار",
    ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ",
    ur: "اے اللہ! تو میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں، میں اپنی طاقت کے مطابق تیرے عہد پر قائم ہوں۔",
    en: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant, and I remain faithful to Your covenant as much as I can.", ref: "بخاری — 6306"
  },
  {
    id: "dua-clothes", title: "کپڑا پہننے کی دعا",
    ar: "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    ur: "سب تعریف اللہ کے لیے جس نے مجھے یہ کپڑا پہنایا اور بغیر میری طاقت و قوت کے عطا کیا۔",
    en: "All praise is for Allah Who clothed me with this and provided it to me without any power or strength of my own.", ref: "ابو داؤد — 4023"
  },
  {
    id: "dua-anger", title: "غصے کے وقت",
    ar: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",
    ur: "میں اللہ کی پناہ مانگتا ہوں شیطان مردود سے۔",
    en: "I seek refuge in Allah from the accursed Satan.", ref: "بخاری — 3282"
  },
  {
    id: "dua-protection", title: "صبح و شام کی حفاظت",
    ar: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    ur: "اللہ کے نام سے، جس کے نام کے ساتھ زمین و آسمان کی کوئی چیز نقصان نہیں دے سکتی، وہ سب سننے والا جاننے والا ہے۔",
    en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.", ref: "ابو داؤد — 5088"
  },
  {
    id: "dua-both-worlds", title: "دنیا و آخرت کی بھلائی",
    ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    ur: "اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی، اور آگ کے عذاب سے بچا۔",
    en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.", ref: "قرآن — البقرہ 201"
  }
];

const SEHRI = [
  "05:18", "05:18", "05:17", "05:17", "05:16", "05:16", "05:15", "05:15", "05:14", "05:14",
  "05:13", "05:13", "05:12", "05:12", "05:11", "05:11", "05:10", "05:10", "05:09", "05:09",
  "05:08", "05:08", "05:07", "05:07", "05:06", "05:06", "05:05", "05:05", "05:04", "05:04"
];

const IFTAR = [
  "17:52", "17:53", "17:53", "17:54", "17:55", "17:55", "17:56", "17:57", "17:57", "17:58",
  "17:59", "17:59", "18:00", "18:01", "18:01", "18:02", "18:03", "18:03", "18:04", "18:05",
  "18:05", "18:06", "18:07", "18:07", "18:08", "18:09", "18:09", "18:10", "18:11", "18:11"
];

const MONTHS = ["فروری", "مارچ"];

export const RAMADAN_DEFAULTS = {
  year: "2027",
  city: "لاہور",
  note: "اوقات نمونہ ہیں — ایڈمن پینل سے اپنے شہر کے مطابق درست کریں۔",
  days: Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    const date = new Date(2027, 1, 7 + day); // 8 Feb 2027 = 1 Ramadan
    const gregorian = `${date.getDate()} ${MONTHS[date.getMonth() - 1]} 2027`;
    return {
      id: `ramadan-${day}`,
      no: day,
      ramadanDate: `${day} رمضان 1448ھ`,
      gregorianDate: gregorian,
      sehri: SEHRI[i],
      iftar: IFTAR[i]
    };
  })
};

export function islamicDefaults() {
  return {
    asma: ASMA_DEFAULTS.map(x => ({ ...x })),
    prophet: PROPHET_DEFAULTS.map(x => ({ ...x })),
    stories: STORY_DEFAULTS.map(x => ({ ...x })),
    duas: DUA_DEFAULTS.map(x => ({ ...x })),
    ramadan: {
      year: RAMADAN_DEFAULTS.year,
      city: RAMADAN_DEFAULTS.city,
      note: RAMADAN_DEFAULTS.note,
      days: RAMADAN_DEFAULTS.days.map(x => ({ ...x }))
    }
  };
}

export function blankIsh(kind) {
  const id = `${kind}-${Date.now().toString(36)}`;
  if (kind === "stories") {
    return { id, title: "نئی کہانی", ar: "", ur: "", en: "" };
  }
  if (kind === "duas") {
    return { id, title: "نئی دعا", ar: "", ur: "", en: "", ref: "" };
  }
  return { id, no: 0, ar: "", ur: "", en: "" };
}

export function blankRamadanDay(no) {
  return {
    id: `ramadan-${Date.now().toString(36)}`,
    no,
    ramadanDate: `${no} رمضان`,
    gregorianDate: "",
    sehri: "",
    iftar: ""
  };
}
