/* Authentic human recordings for the prayer and dhikr screens.
   The Arabic adhkar stream the Hisnul Muslim per-dua recordings (a human
   reciter); the ayahs inside the prayer stream Mishary Rashid Alafasy.
   A step only gets a recording when its wording is the wording that was
   checked against the source. Steps without such a recording (qunut,
   tasbihat, post-salam dua, and the method-specific wordings that no source
   records) use the device Arabic voice reading exactly the displayed text,
   which the lesson labels. */

const HISN = "https://cdn.jsdelivr.net/gh/sheikhhanif/Hisnul_Muslim_Database@07533fa1494d02c4b24aecb3ad7267e09219c956/audio";
const QURAN = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/";

const hisn = n => `${HISN}/${n}hm.mp3`;
const ayah = n => `${QURAN}${n}.mp3`;
const times = (clip, count) => Array.from({ length: count }, () => ({ ...clip }));

export const RECORDING_SOURCE = {
  short: "اصل انسانی تلاوت",
  detail: "حصن المسلم · مشاری رشید العفاسی"
};

/* Prayer-step id → recordings played in order. The wording of each recording
   was checked against the Hisnul Muslim database before it was mapped here. */
export const STEP_RECORDINGS = {
  /* Hisnul Muslim row 234 is the takbir alone ("اللهُ أَكْبَرُ") and its
     clip is one short utterance, matching the single takbir shown on screen. */
  takbir: [{ src: hisn(234) }],
  qiyam: [{ src: hisn(28) }],                       // سبحانك اللهم وبحمدك
  taawwudh: [{ src: hisn(193) }, { src: ayah(1) }], // تعوذ + بسم الله
  fatiha: [1, 2, 3, 4, 5, 6, 7].map(n => ({ src: ayah(n) })), // مکمل سورت — سات آیات
  surah: [6222, 6223, 6224, 6225].map(n => ({ src: ayah(n) })), // مکمل سورت الاخلاص
  ruku: times({ src: hisn(33) }, 3),                // سبحان ربي العظيم — تین بار
    qawmah: [{ src: hisn(38) }, { src: hisn(39) }],   // سمع الله لمن حمده + ربنا ولك الحمد...
  /* Jafari qawmah is a different wording. Both halves were checked against a
     published source: Hisn #38 and Qur'an 1:2 ("الحمد لله رب العالمين"). */
  qawmahShia: [{ src: hisn(38) }, { src: ayah(2) }],
  sujud: times({ src: hisn(41) }, 3),                // سبحان ربي الأعلى — تین بار
  jalsa: [{ src: hisn(48) }],                       // رب اغفر لي، رب اغفر لي
  sujud2: times({ src: hisn(41) }, 3),              // سبحان ربي الأعلى — تین بار
  tashahhud: [{ src: hisn(52) }],
  durood: [{ src: hisn(53) }],
  dua: [{ src: hisn(57) }]
};

/* Steps whose wording is not in the human recording set. Kept explicit so the
   lesson can tell the learner which audio is the device voice. */
export const NO_RECORDING_REASON = {
  salam: "سلام کی واحد انسانی ریکارڈنگ دستیاب نہیں — دستیاب فائل میں یہی فقرہ کئی بار دہرایا گیا ہے، اس لیے آلہ وہی دکھایا متن پڑھتا ہے۔",
  stand: "اگلی رکعت کے تکبیر کی الگ ریکارڈنگ دستیاب نہیں — آلہ وہی «اللہ اکبر» پڑھتا ہے۔",
  tasbihat: "تسبیحات اربعہ کی انسانی ریکارڈنگ اس ایپ میں دستیاب نہیں — آلہ وہی دکھایا متن پڑھتا ہے۔",
  qunut: "قنوت کی انسانی ریکارڈنگ اس ایپ میں دستیاب نہیں — آلہ وہی دکھایا متن پڑھتا ہے۔",
  "qunut-witr": "قنوتِ وتر کی انسانی ریکارڈنگ اس ایپ میں دستیاب نہیں — آلہ وہی دکھایا متن پڑھتا ہے۔",
  complete: "بعد از نماز دعا کی الگ انسانی ریکارڈنگ دستیاب نہیں — آلہ وہی دکھایا متن پڑھتا ہے۔"
};

/** What audio a lesson step can offer, and whether it is human or device. */
export function stepAudioInfo(id, methodArabic = false) {
  if (methodArabic) {
    return {
      kind: "device",
      clips: null,
      label: "آلے کی آواز",
      detail: "اس مسلک کی اصل انسانی ریکارڈنگ دستیاب نہیں — آلہ وہی دکھایا متن پڑھتا ہے۔",
      reason: "اس مسلک کی اصل انسانی ریکارڈنگ دستیاب نہیں۔"
    };
  }
  const clips = STEP_RECORDINGS[id];
  if (clips && clips.length) {
    const detail = id === "fatiha" || id === "surah"
      ? "مشاری رشید العفاسی — تلاوتِ قرآن"
      : id === "takbir"
        ? "حصن المسلم — اصل انسانی آواز (ایک تکبیر)"
        : RECORDING_SOURCE.detail;
    return {
      kind: "human",
      clips,
      label: RECORDING_SOURCE.short,
      detail,
      reason: ""
    };
  }
  return {
    kind: "device",
    clips: null,
    label: "آلے کی آواز",
    detail: NO_RECORDING_REASON[id] || "اس رکن کی اصل انسانی ریکارڈنگ دستیاب نہیں — آلہ وہی دکھایا متن پڑھتا ہے۔",
    reason: NO_RECORDING_REASON[id] || "اصل انسانی ریکارڈنگ دستیاب نہیں۔"
  };
}

/* Listening tracks reuse the same authentic recordings for the Arabic
   column; the Saraiki meaning stays as text. The takbir track used the first
   seconds of an adhan, which begins with the takbir twice, so it now plays
   the single verified takbir instead. */
export const TRACK_RECORDINGS = {
  takbir: STEP_RECORDINGS.takbir,
  sana: STEP_RECORDINGS.qiyam,
  taawwudh: STEP_RECORDINGS.taawwudh,
  fatiha: STEP_RECORDINGS.fatiha,
  ruku: STEP_RECORDINGS.ruku,
  sujud: STEP_RECORDINGS.sujud,
  tashahhud: STEP_RECORDINGS.tashahhud
};
