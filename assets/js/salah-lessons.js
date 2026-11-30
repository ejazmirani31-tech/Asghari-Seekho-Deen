/* Five daily prayers as separate step-by-step courses.
   Each school has its own part plan (Sunnah / Fard / Nafl / Witr counts and
   recitation rules) and the actions themselves come from salah-fiqh.js, so a
   lesson never borrows another school's wording, posture or image. */

import { salahSteps } from "./data.js";
import { ayahList, surahArabic, surahTranslation, surahMeta } from "./salah-text.js";

export const PRAYERS = [
  { id: "fajr", name: "فجر", arabic: "الْفَجْرِ", time: "صبح صادق تا طلوعِ آفتاب" },
  { id: "zuhr", name: "ظہر", arabic: "الظُّهْرِ", time: "زوال کے بعد" },
  { id: "asr", name: "عصر", arabic: "الْعَصْرِ", time: "عصر تا غروبِ آفتاب" },
  { id: "maghrib", name: "مغرب", arabic: "الْمَغْرِبِ", time: "غروب کے فوراً بعد" },
  { id: "isha", name: "عشاء", arabic: "الْعِشَاءِ", time: "شفق غائب ہونے کے بعد" }
];

const NAFILA_PAIR = "نوافل دو دو رکعت (ہر جوڑی کے بعد سلام) پڑھی جاتی ہیں؛ یہاں ایک جوڑی سکھائی گئی ہے۔";

/* Part plans: default surahRakats = all rakats (Sunnah/Nafl), fard uses the
   school's rule for the third and fourth rakat. */
const PLANS = {
  hanafi: {
    fajr: [
      { id: "sunnah", name: "سنت مؤکدہ", kind: "sunnah", rakats: 2, note: "فجر کی دو سنت مؤکدہ فرض سے پہلے پڑھی جاتی ہیں۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 2, surahRakats: 2, note: "فجر کی دو رکعت فرض؛ قرأت بلند آواز سے۔" }
    ],
    zuhr: [
      { id: "sunnah", name: "سنت مؤکدہ", kind: "sunnah", rakats: 4, note: "ظہر سے پہلے چار سنت مؤکدہ۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, note: "چار رکعت فرض؛ پہلی دو میں سورت، تیسری چوتھی میں صرف فاتحہ۔" },
      { id: "sunnah2", name: "سنت مؤکدہ (بعد)", kind: "sunnah", rakats: 2, note: "فرض کے بعد دو سنت مؤکدہ۔" },
      { id: "nafl", name: "نفل", kind: "nafl", rakats: 2, note: "دو نفل۔" }
    ],
    asr: [
      { id: "sunnah", name: "سنت غیر مؤکدہ", kind: "sunnah", rakats: 4, note: "عصر سے پہلے چار سنت غیر مؤکدہ۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, note: "چار رکعت فرض؛ پہلی دو میں سورت، تیسری چوتھی میں صرف فاتحہ۔" }
    ],
    maghrib: [
      { id: "fard", name: "فرض", kind: "fard", rakats: 3, surahRakats: 2, note: "تین رکعت فرض؛ دوسری رکعت کے بعد قعدہ، پھر تیسری۔" },
      { id: "sunnah", name: "سنت مؤکدہ", kind: "sunnah", rakats: 2, note: "فرض کے بعد دو سنت مؤکدہ۔" },
      { id: "nafl", name: "نفل", kind: "nafl", rakats: 2, note: "دو نفل۔" }
    ],
    isha: [
      { id: "sunnah", name: "سنت غیر مؤکدہ", kind: "sunnah", rakats: 4, note: "عشاء سے پہلے چار سنت غیر مؤکدہ۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, note: "چار رکعت فرض؛ پہلی دو میں سورت، تیسری چوتھی میں صرف فاتحہ۔" },
      { id: "sunnah2", name: "سنت مؤکدہ (بعد)", kind: "sunnah", rakats: 2, note: "فرض کے بعد دو سنت مؤکدہ۔" },
      { id: "witr", name: "وتر واجب", kind: "witr", rakats: 3, surahRakats: 3, qunut: "witr", note: "تین رکعت وتر؛ دوسری رکعت پر تشہد کے بعد تیسری کھڑے ہوں، قنوت رکوع سے پہلے۔" },
      { id: "nafl", name: "نفل", kind: "nafl", rakats: 2, note: "دو نفل۔" }
    ]
  },
  "ahle-hadith": {
    fajr: [
      { id: "sunnah", name: "سنت", kind: "sunnah", rakats: 2, note: "فجر کی دو سنت فرض سے پہلے۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 2, surahRakats: 2, note: "دو رکعت فرض؛ فجر میں قرأت بلند آواز سے۔" }
    ],
    zuhr: [
      { id: "sunnah", name: "سنت", kind: "sunnah", rakats: 4, note: "ظہر سے پہلے چار سنت۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, note: "چار رکعت فرض؛ تیسری چوتھی میں صرف فاتحہ۔" },
      { id: "sunnah2", name: "سنت (بعد)", kind: "sunnah", rakats: 2, note: "فرض کے بعد دو سنت۔" }
    ],
    asr: [
      { id: "sunnah", name: "سنت غیر مؤکدہ", kind: "sunnah", rakats: 4, note: "عصر سے پہلے چار سنت غیر مؤکدہ۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, note: "چار رکعت فرض؛ تیسری چوتھی میں صرف فاتحہ۔" }
    ],
    maghrib: [
      { id: "fard", name: "فرض", kind: "fard", rakats: 3, surahRakats: 2, note: "تین رکعت فرض؛ دوسری رکعت کے بعد قعدہ۔" },
      { id: "sunnah", name: "سنت", kind: "sunnah", rakats: 2, note: "فرض کے بعد دو سنت۔" }
    ],
    isha: [
      { id: "sunnah", name: "سنت", kind: "sunnah", rakats: 2, note: "عشاء سے پہلے دو سنت۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, note: "چار رکعت فرض؛ تیسری چوتھی میں صرف فاتحہ۔" },
      { id: "witr", name: "وتر", kind: "witr", rakats: 3, surahRakats: 3, qunut: "witr", note: "تین رکعت وتر ایک سلام کے ساتھ؛ تیسری رکعت میں قنوت۔" },
      { id: "nafl", name: "نفل", kind: "nafl", rakats: 2, note: "دو نفل۔" }
    ]
  },
  jafari: {
    fajr: [
      { id: "nafl", name: "نافلہ", kind: "nafl", rakats: 2, note: "فجر سے پہلے دو رکعت نافلہ (نافلۂ فجر)۔" },
      { id: "fard", name: "فرض", kind: "fard", rakats: 2, surahRakats: 2, qunut: "jafari", note: "دو رکعت فرض؛ دوسری رکعت میں رکوع سے پہلے قنوت۔" }
    ],
    zuhr: [
      { id: "nafl", name: "نافلہ", kind: "nafl", rakats: 2, count: 8, note: `ظہر سے پہلے آٹھ رکعت نافلہ — ${NAFILA_PAIR}` },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, qunut: "jafari", tasbihat: true, note: "چار رکعت فرض؛ تیسری چوتھی میں تسبیحات اربعہ، دوسری رکعت میں قنوت۔" }
    ],
    asr: [
      { id: "nafl", name: "نافلہ", kind: "nafl", rakats: 2, count: 8, note: `عصر سے پہلے آٹھ رکعت نافلہ — ${NAFILA_PAIR}` },
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, qunut: "jafari", tasbihat: true, note: "چار رکعت فرض؛ تیسری چوتھی میں تسبیحات اربعہ، دوسری رکعت میں قنوت۔" }
    ],
    maghrib: [
      { id: "fard", name: "فرض", kind: "fard", rakats: 3, surahRakats: 2, qunut: "jafari", note: "تین رکعت فرض؛ دوسری رکعت کے بعد قعدۂ تشہد، پھر تیسری۔" },
      { id: "nafl", name: "نافلہ", kind: "nafl", rakats: 2, count: 4, note: `مغرب کے بعد چار رکعت نافلہ — ${NAFILA_PAIR}` }
    ],
    isha: [
      { id: "fard", name: "فرض", kind: "fard", rakats: 4, surahRakats: 2, qunut: "jafari", tasbihat: true, note: "چار رکعت فرض؛ تیسری چوتھی میں تسبیحات اربعہ، دوسری رکعت میں قنوت۔" },
      { id: "nafl", name: "نافلہ", kind: "nafl", rakats: 2, note: "عشاء کے بعد دو رکعت نافلہ نشستہ (بیٹھ کر)۔" }
    ]
  }
};

export const FIQH_LABEL = { hanafi: "حنفی", "ahle-hadith": "اہلِ حدیث", jafari: "جعفری" };

const KIND_AR = { fard: "فَرْضًا", sunnah: "سُنَّةً", nafl: "نَافِلَةً", witr: "وَاجِبًا" };
const KIND_UR = { fard: "فرض", sunnah: "سنت", nafl: "نفل", witr: "واجب" };
const KIND_EN = { fard: "obligatory (fard)", sunnah: "sunnah", nafl: "voluntary (nafl)", witr: "witr (wajib)" };
const PRAYER_UR = { fajr: "فجر", zuhr: "ظہر", asr: "عصر", maghrib: "مغرب", isha: "عشاء" };
const PRAYER_EN = { fajr: "Fajr", zuhr: "Zuhr", asr: "Asr", maghrib: "Maghrib", isha: "Isha" };
const PRAYER_SR = { fajr: "فجر", zuhr: "ظہر", asr: "عصر", maghrib: "مغرب", isha: "عشاء" };
const RAKAT_AR = { 2: "رَكْعَتَيْنِ", 3: "ثَلَاثَ رَكَعَاتٍ", 4: "أَرْبَعَ رَكَعَاتٍ" };
const RAKAT_UR = { 2: "دو رکعت", 3: "تین رکعت", 4: "چار رکعت" };
const RAKAT_EN = { 2: "two rakats", 3: "three rakats", 4: "four rakats" };
const RAKAT_SR = { 2: "ݙو رکعت", 3: "ترے رکعت", 4: "چار رکعت" };

export function prayerParts(fiqh, prayerId) {
  const plan = PLANS[fiqh] || PLANS.hanafi;
  return plan[prayerId] || plan.fajr;
}

export function defaultPart(fiqh, prayerId) {
  const parts = prayerParts(fiqh, prayerId);
  return (parts.find(p => p.kind === "fard") || parts[0]).id;
}

function niyyah(prayerId, part, method) {
  const r = part.rakats;
  const kindAr = KIND_AR[part.kind] || KIND_AR.fard;
  const kindUr = KIND_UR[part.kind] || KIND_UR.fard;
  return {
    name: `نیت — ${part.name}`,
    arabicName: "نِيَّة",
    ar: `نَوَيْتُ أَنْ أُصَلِّيَ لِلَّهِ تَعَالَىٰ ${RAKAT_AR[r] || ""} صَلَاةَ ${(PRAYERS.find(p => p.id === prayerId) || PRAYERS[0]).arabic} ${kindAr}`,
    translit: `Nawaytu an usalliya lillahi ta'ala ${r === 2 ? "rak'atayni" : r === 3 ? "thalatha rak'atin" : "arba'a rak'atin"} salata-l-${PRAYER_EN[prayerId].toLowerCase()} ${part.kind === "fard" ? "fardan" : part.kind === "witr" ? "wajiban" : part.kind === "sunnah" ? "sunnatan" : "nafilatan"}.`,
    ur: `میں نے اللہ تعالیٰ کے لیے ${PRAYER_UR[prayerId]} کی ${RAKAT_UR[r]} ${kindUr} ادا کرنے کی نیت کی۔`,
    en: `I intend to pray ${RAKAT_EN[r]} of ${PRAYER_EN[prayerId]} as ${KIND_EN[part.kind] || KIND_EN.fard} for Allah, the Most High.`,
    sr: `میں اللہ تعالیٰ سانگے ${PRAYER_SR[prayerId]} دی ${RAKAT_SR[r]} ${kindUr} ادا کرݨ دی نیت کیتی۔`,
    urdu: `قبلہ رُخ کھڑے ہو کر دل میں یہ ارادہ کریں: ${PRAYER_UR[prayerId]} کی ${RAKAT_UR[r]} ${kindUr} اللہ کے لیے ادا کر رہا ہوں۔ نیت کا مقام دل ہے؛ زبان کے الفاظ مستحب ہیں۔`,
    note: `${FIQH_LABEL[method] || ""}: ${part.note}`
  };
}

const PREP = {
  name: "تیاری",
  arabicName: "الطَّهَارَة",
  ar: "",
  translit: "",
  ur: "وضو کر کے پاک کپڑوں میں، ستر ڈھانپ کر قبلہ رُخ کھڑے ہوں اور سامنے سجدہ گاہ پر نظر رکھیں۔",
  en: "Make wudu, wear clean clothes, cover the body, face the qiblah and look at the place of prostration.",
  sr: "وضو کر کے پاک کپڑیں پا کے، ستر ڑکپ کے قبلہ رُخ کھڑے تھیوو تے سجدے دی جاہ تے نظر رکھو۔",
  urdu: "وضو، پاکی، ستر اور قبلہ — یہ چاروں نماز سے پہلے ضروری ہیں۔ اسی کھڑے ہونے میں نیت دل میں ہو گی۔",
  note: "نماز شروع کرنے سے پہلے طہارت، ستر اور قبلہ کی درستی یقینی بنائیں۔"
};

const STAND = {
  name: "اگلی رکعت کے لیے کھڑے ہوں",
  arabicName: "الْقِيَام",
  ar: "اللَّهُ أَكْبَرُ",
  translit: "Allahu Akbar.",
  ur: "تکبیر کہتے ہوئے کھڑے ہوں اور ہاتھ پہلے رکعت کی طرح باندھ لیں؛ پھر سورۃ الفاتحہ پڑھیں۔",
  en: "Stand up saying Allahu Akbar, place the hands as in the first rakat, then recite al-Fatihah.",
  sr: "تکبیر آکھدے ہوئے اُٹھو تے ہتھ پہلی رکعت آلی کار ٻدھو؛ وَلّھے سورۃ الفاتحہ پڑھو۔",
  urdu: "کھڑے ہوتے وقت تکبیر کہنا سنت ہے۔ تیسری اور چوتھی رکعت میں سورت نہیں، صرف فاتحہ پڑھیں۔",
  note: "رکعت کے آغاز پر تکبیر، پھر قیام اور قرأت۔"
};

const TASBIHAT = {
  name: "تسبیحات اربعہ",
  arabicName: "التَّسْبِيحَاتُ الْأَرْبَع",
  ar: "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
  translit: "Subhanallahi walhamdu lillahi wa la ilaha illallahu wallahu akbar.",
  ur: "تیسری اور چوتھی رکعت میں سورۃ الفاتحہ کی جگہ تین بار تسبیحات اربعہ پڑھیں۔",
  en: "In the third and fourth rakat recite the four tasbihs three times instead of al-Fatihah.",
  sr: "تریجھی تے چوتھی رکعت وِچ سورۃ الفاتحہ دی جاہ تے ترے واری تسبیحات اربعہ پڑھو۔",
  urdu: "تیسری اور چوتھی رکعت میں تین بار: سبحان الله والحمد لله ولا إله إلا الله والله أكبر۔",
  note: "جعفری: تیسری چوتھی رکعت میں تسبیحات اربعہ (یا فاتحہ) کافی ہے۔",
  repeat: 3
};

const QUNUT = {
  name: "قنوت",
  arabicName: "الْقُنُوت",
  ar: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
  translit: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
  ur: "دوسری رکعت میں سورت کے بعد، رکوع سے پہلے ہاتھ اٹھا کر قنوت کی دعا پڑھیں۔",
  en: "In the second rakat, after the surah and before ruku, raise the hands and recite the qunut supplication.",
  sr: "ٻئی رکعت وِچ سورت دے بعد، رکوع کنوں پہلے ہتھ چا کے قنوت دی دعا پڑھو۔",
  urdu: "قنوت ہاتھ اٹھا کر پڑھی جاتی ہے؛ فجر اور دیگر نمازوں میں دوسری رکعت میں رکوع سے پہلے۔",
  note: "جعفری: قنوت دوسری رکعت میں رکوع سے پہلے، ہاتھ اٹھا کر۔"
};

const QUNUT_WITR = {
  name: "قنوتِ وتر",
  arabicName: "قُنُوت",
  ar: "اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ",
  translit: "Allahumma inna nasta'inuka wa nastaghfiruka wa nu'minu bika wa natawakkalu 'alayka wa nuthni 'alaykal-khayr.",
  ur: "وتر کی تیسری رکعت میں سورت کے بعد، رکوع سے پہلے ہاتھ اٹھا کر قنوتِ وتر پڑھیں۔",
  en: "In the third rakat of witr, after the surah and before ruku, raise the hands and recite the witr qunut.",
  sr: "وتر دی تریجھی رکعت وِچ سورت دے بعد، رکوع کنوں پہلے ہتھ چا کے قنوتِ وتر پڑھو۔",
  urdu: "قنوتِ وتر رکوع سے پہلے پڑھی جاتی ہے؛ اس کے بعد رکوع میں جائیں۔",
  note: "وتر میں قنوت رکوع سے پہلے۔"
};

const COMPLETE = {
  name: "نماز مکمل",
  arabicName: "إِتْمَام",
  ar: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
  translit: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik.",
  ur: "سلام کے بعد تین بار استغفر اللہ، آیت الکرسی اور تسبیحات پڑھیں؛ یہ دعا بھی پڑھی جا سکتی ہے۔",
  en: "After the salam, seek forgiveness, recite Ayat al-Kursi and the tasbihs; this supplication may also be said.",
  sr: "سلام دے بعد ترے واری استغفر اللہ، آیت الکرسی تے تسبیحات پڑھو؛ اے دعا وی پڑھی ونج سڳدی ہے۔",
  urdu: "نماز مکمل ہو گئی۔ سلام کے بعد کے اذکار اختیاری ہیں؛ نماز کا فرض حصہ مکمل ہے۔",
  note: "سلام کے ساتھ نماز مکمل ہو جاتی ہے؛ اب اذکارِ بعد از نماز پڑھیں۔"
};

function makeStep(part, rakat, content, posture, baseId, extra = {}) {
  return {
    key: `${part.id}-${rakat}-${baseId}-${extra.tag || content.name}`,
    tag: extra.tag || "",
    ayahs: content.ayahs || [],
    id: baseId,
    audioId: extra.audioId || content.audioId || baseId,
    methodArabic: Boolean(content.methodArabic),
    repeat: Math.max(1, Number(content.repeat) || 1),
    verifiedQuran: Boolean(content.verifiedQuran),
    surah: content.surah || null,
    partId: part.id,
    partName: part.name,
    partKind: part.kind,
    rakat,
    ofRakats: part.rakats,
    posture,
    baseId,
    name: extra.name || content.name,
    arabicName: content.arabicName,
    ar: content.ar || "",
    translit: content.translit || "",
    ur: content.ur || "",
    en: content.en || "",
    sr: content.sr || "",
    urdu: content.urdu || "",
    note: content.note || ""
  };
}

function contentOf(step) {
  const out = {
    name: step.name,
    arabicName: step.arabicName,
    ar: step.arabic,
    translit: step.translit,
    ur: step.ur,
    en: step.en,
    sr: step.sr,
    urdu: step.urdu,
    note: step.note,
    audioId: step.audioId || step.id,
    methodArabic: Boolean(step.methodArabic),
    verifiedQuran: false,
    surah: null
  };
  /* A recitation that is a whole surah is always resolved from the mushaf
     data: all seven ayahs of al-Fatiha and all four of al-Ikhlas, with their
     complete translations and the ayah list used for audio. */
  if (step.id === "fatiha" || step.id === "surah") {
    const surahId = step.id === "fatiha" ? "fatiha" : "ikhlas";
    out.ar = surahArabic(surahId);
    out.ur = surahTranslation(surahId, "ur");
    out.en = surahTranslation(surahId, "en");
    out.sr = surahTranslation(surahId, "sr");
    out.ayahs = ayahList(surahId);
    out.verifiedQuran = true;
    out.surah = surahMeta(surahId);
  }
  return out;
}

/** Builds the ordered lesson for one prayer, part and school. */
export function buildLesson(fiqh, prayerId, partId) {
  const method = PLANS[fiqh] ? fiqh : "hanafi";
  const prayer = PRAYERS.find(p => p.id === prayerId) || PRAYERS[0];
  const parts = prayerParts(method, prayer.id);
  const part = parts.find(p => p.id === partId) || parts.find(p => p.kind === "fard") || parts[0];
  const byId = Object.fromEntries(salahSteps(method).map(s => [s.id, s]));
  const base = id => contentOf(byId[id] || {});
  const posture = id => (byId[id] && byId[id].posture) || "qiyam";

  const steps = [];
  const N = part.rakats;
  const surahRakats = part.surahRakats || N;
  const shia = method === "jafari";
  const tasbihat = Boolean(part.tasbihat && shia && N > 2);

  steps.push(makeStep(part, 1, PREP, "qiyam", "niyyah", { tag: "prep", name: "تیاری و طہارت" }));
  steps.push(makeStep(part, 1, niyyah(prayer.id, part, method), "qiyam", "niyyah", { tag: "niyyah" }));

  for (let r = 1; r <= N; r++) {
    const isLast = r === N;
    if (r === 1) {
      steps.push(makeStep(part, r, base("takbir"), posture("takbir"), "takbir", { tag: "takbir" }));
    } else {
      steps.push(makeStep(part, r, STAND, "qiyam", "qiyam", { tag: "stand", audioId: "takbir", name: `رکعت ${r} — کھڑے ہوں` }));
    }
    if (r === 1) {
      steps.push(makeStep(part, r, base("qiyam"), posture("qiyam"), "qiyam", { tag: "qiyam" }));
      steps.push(makeStep(part, r, base("taawwudh"), posture("taawwudh"), "taawwudh", { tag: "taawwudh" }));
    }
    if (tasbihat && r > 2) {
      steps.push(makeStep(part, r, TASBIHAT, "qiyam", "qiyam", { tag: "tasbihat", audioId: "tasbihat" }));
    } else {
      steps.push(makeStep(part, r, base("fatiha"), posture("fatiha"), "fatiha", { tag: "fatiha" }));
      if (r <= surahRakats) {
        steps.push(makeStep(part, r, base("surah"), posture("surah"), "surah", { tag: "surah" }));
      }
    }
    if (shia && part.qunut === "jafari" && r === 2) {
      steps.push(makeStep(part, r, QUNUT, "qiyam", "qiyam", { tag: "qunut", audioId: "qunut" }));
    }
    if (part.qunut === "witr" && r === 3) {
      steps.push(makeStep(part, r, QUNUT_WITR, "qiyam", "qiyam", { tag: "qunut-witr", audioId: "qunut-witr" }));
    }

    steps.push(makeStep(part, r, base("ruku"), posture("ruku"), "ruku", { tag: "ruku" }));
    steps.push(makeStep(part, r, base("qawmah"), "qawmah", "qawmah", { tag: "qawmah" }));
    steps.push(makeStep(part, r, base("sujud"), posture("sujud"), "sujud", { tag: "sujud" }));
    steps.push(makeStep(part, r, base("jalsa"), "jalsa", "jalsa", { tag: "jalsa" }));
    steps.push(makeStep(part, r, base("sujud2"), posture("sujud"), "sujud2", { tag: "sujud2" }));

    if (isLast) {
      steps.push(makeStep(part, r, base("tashahhud"), "qadah", "tashahhud", { tag: "tashahhud-final" }));
      steps.push(makeStep(part, r, base("durood"), "qadah", "durood", { tag: "durood" }));
      steps.push(makeStep(part, r, base("dua"), "qadah", "dua", { tag: "dua" }));
      steps.push(makeStep(part, r, base("salam"), posture("salam"), "salam", { tag: "salam" }));
    } else if (r === 2 && N > 2) {
      steps.push(makeStep(part, r, base("tashahhud"), "qadah", "tashahhud", { tag: "tashahhud-mid" }));
    }
  }

  steps.push(makeStep(part, N, COMPLETE, "salam", "salam", { tag: "complete", audioId: "complete", name: "نماز مکمل — اذکارِ بعد از نماز" }));

  return { prayer, part, parts, steps, fiqh: method };
}

/** Lesson state resolved against the current part plans. */
export function lessonView(state) {
  const fiqh = state.fiqh || "hanafi";
  const lesson = (state.salah && state.salah.lesson) || {};
  const prayerId = PRAYERS.some(p => p.id === lesson.prayer) ? lesson.prayer : "fajr";
  const built = buildLesson(fiqh, prayerId, lesson.partId);
  const idx = Math.max(0, Math.min(built.steps.length - 1, Number(lesson.step) || 0));
  return {
    ...built,
    index: idx,
    step: built.steps[idx],
    done: Array.isArray(lesson.done) ? lesson.done : [],
    completed: Boolean(lesson.completed)
  };
}

/** "فجر: فرض 2 · سنت 2" — used by the prayer cards. */
export function partSummary(fiqh, prayerId) {
  return prayerParts(fiqh, prayerId).map(p => `${p.name} ${p.rakats}`);
}

export function fardCount(fiqh, prayerId) {
  const fard = prayerParts(fiqh, prayerId).find(p => p.kind === "fard");
  return fard ? fard.rakats : 0;
}
