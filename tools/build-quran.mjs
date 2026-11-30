/* Builds the bundled complete-Quran dataset from the verified editions of the
   Al Quran Cloud API (Tanzil Uthmani text, Sahih International English and
   Fateh Muhammad Jalandhry Urdu). The script validates 114 surahs, 6236 ayahs,
   ayah sequence and all 30 paras before writing assets/data/quran.json, and it
   never edits the Arabic text it receives. */

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";

const DIR = process.env.QURAN_SRC || ".tmp-quran";
const read = name => JSON.parse(readFileSync(`${DIR}/${name}.json`, "utf8"));
const arabic = read("quran-uthmani");
const english = read("en.sahih");
const urdu = read("ur.jalandhry");

const problems = [];
if (arabic.code !== 200 || !arabic.data || !Array.isArray(arabic.data.surahs)) {
  problems.push("Arabic edition response is not usable");
}
if (english.code !== 200 || !english.data) problems.push("English edition response is not usable");
if (urdu.code !== 200 || !urdu.data) problems.push("Urdu edition response is not usable");
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

const arSurahs = arabic.data.surahs;
const enSurahs = english.data.surahs;
const urSurahs = urdu.data.surahs;

if (arSurahs.length !== 114) problems.push(`Arabic has ${arSurahs.length} surahs`);
if (enSurahs.length !== 114) problems.push(`English has ${enSurahs.length} surahs`);
if (urSurahs.length !== 114) problems.push(`Urdu has ${urSurahs.length} surahs`);

const juzStarts = new Map();
const surahs = [];
let global = 0;
let totalAyahs = 0;

arSurahs.forEach((surah, si) => {
  const en = enSurahs[si];
  const ur = urSurahs[si];
  if (en.number !== surah.number) problems.push(`English surah ${si + 1} is number ${en.number}`);
  if (ur.number !== surah.number) problems.push(`Urdu surah ${si + 1} is number ${ur.number}`);
  if (!surah.ayahs.length) problems.push(`Surah ${surah.number} is empty`);
  if (en.ayahs.length !== surah.ayahs.length) problems.push(`English surah ${surah.number} is misaligned`);
  if (ur.ayahs.length !== surah.ayahs.length) problems.push(`Urdu surah ${surah.number} is misaligned`);

  const ayahs = surah.ayahs.map((ayah, ai) => {
    global += 1;
    totalAyahs += 1;
    const enAyah = en.ayahs[ai];
    const urAyah = ur.ayahs[ai];

    if (ayah.numberInSurah !== ai + 1) problems.push(`Surah ${surah.number} ayah order broken at ${ayah.numberInSurah}`);
    if (ayah.number !== global) problems.push(`Global ayah number broken at ${surah.number}:${ayah.numberInSurah}`);
    if (enAyah.number !== ayah.number) problems.push(`English ayah misaligned at ${surah.number}:${ayah.numberInSurah}`);
    if (urAyah.number !== ayah.number) problems.push(`Urdu ayah misaligned at ${surah.number}:${ayah.numberInSurah}`);
    /* The provider prefixes the very first ayah with a UTF-8 BOM; it is an
       encoding marker, not Quranic text, so only that marker is removed. */
    const arabicText = String(ayah.text || "").replace(/^\uFEFF+/, "");
    if (!arabicText.trim()) problems.push(`Empty Arabic at ${surah.number}:${ayah.numberInSurah}`);
    if (!enAyah.text || !enAyah.text.trim()) problems.push(`Empty English at ${surah.number}:${ayah.numberInSurah}`);
    if (!urAyah.text || !urAyah.text.trim()) problems.push(`Empty Urdu at ${surah.number}:${ayah.numberInSurah}`);

    if (!juzStarts.has(ayah.juz)) juzStarts.set(ayah.juz, { no: ayah.juz, surah: surah.number, ayah: ayah.numberInSurah, global: ayah.number });

    return {
      n: ayah.numberInSurah,
      global: ayah.number,
      juz: ayah.juz,
      page: ayah.page,
      ar: arabicText,
      en: enAyah.text,
      ur: urAyah.text
    };
  });

  surahs.push({
    no: surah.number,
    name: surah.name,
    englishName: surah.englishName,
    meaning: surah.englishNameTranslation,
    revelation: surah.revelationType,
    ayahCount: surah.ayahs.length,
    ayahs
  });
});

if (totalAyahs !== 6236) problems.push(`Total ayahs ${totalAyahs}, expected 6236`);
if (juzStarts.size !== 30) problems.push(`Found ${juzStarts.size} paras, expected 30`);
for (let j = 1; j <= 30; j += 1) if (!juzStarts.has(j)) problems.push(`Para ${j} is missing`);

if (problems.length) {
  console.error(`Quran build failed with ${problems.length} problems:`);
  console.error(problems.slice(0, 30).join("\n"));
  process.exit(1);
}

const juz = [...juzStarts.values()].sort((a, b) => a.no - b.no);

const out = {
  generatedAt: new Date().toISOString(),
  source: {
    arabic: {
      edition: arabic.data.edition.identifier,
      name: arabic.data.edition.name,
      englishName: arabic.data.edition.englishName,
      language: arabic.data.edition.language,
      provider: "Al Quran Cloud API · Tanzil Uthmani"
    },
    translations: {
      en: {
        edition: english.data.edition.identifier,
        name: english.data.edition.name,
        englishName: english.data.edition.englishName,
        language: english.data.edition.language
      },
      ur: {
        edition: urdu.data.edition.identifier,
        name: urdu.data.edition.name,
        englishName: urdu.data.edition.englishName,
        language: urdu.data.edition.language
      }
    }
  },
  stats: { surahs: surahs.length, ayahs: totalAyahs, paras: juz.length },
  juz,
  surahs
};

mkdirSync("assets/data", { recursive: true });
const json = JSON.stringify(out);
writeFileSync("assets/data/quran.json", json);

const sha = createHash("sha256").update(json).digest("hex").slice(0, 16);
console.log(`surahs=${surahs.length} ayahs=${totalAyahs} paras=${juz.length}`);
console.log(`bytes=${Buffer.byteLength(json)} sha256=${sha}`);
console.log(`first=${surahs[0].name} ${surahs[0].ayahs[0].ar}`);
console.log(`last=${surahs[113].name} ${surahs[113].ayahs[5].ar}`);
console.log(`paras=${juz.map(j => `${j.no}:${j.surah}/${j.ayah}`).join(" ")}`);
