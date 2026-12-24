/** A small order reader made of plain rules. It leaves a field empty when it is not sure. */
const DAYS: [RegExp, string, string][] = [
  [/\btoday\b|النهارده|النهاردة|اليوم(?!\s*[اأإ]ل)/i, "Today", "اليوم"], [/\btomorrow\b|\btmrw\b|بكرة|بكره|غد[اًا]?/i, "Tomorrow", "غدًا"],
  [/\bsat\w*|السبت/i, "Saturday", "السبت"], [/\bsun\w*|الأحد|الاحد|الحد(?![ا-ي])/i, "Sunday", "الأحد"], [/\bmon(day)?\b|الاثنين|الإثنين|الاتنين/i, "Monday", "الاثنين"], [/\btue\w*|الثلاثاء|التلات/i, "Tuesday", "الثلاثاء"],
  [/\bwed\w*|الأربعاء|الاربعاء|الاربع|الأربع/i, "Wednesday", "الأربعاء"], [/\bthu\w*|الخميس/i, "Thursday", "الخميس"], [/\bfri(day)?\b|الجمعة|الجمعه/i, "Friday", "الجمعة"],
];
const UNIT = "(?:boxes|box|bottles?|bags?|kilos?|kg|pcs|pieces?|packs?|cups?|x|علبة|علب|علبه|كيلو|كرتونة|كرتون|قطعة|قطع|كيس|أكياس|اكياس|زجاجة|زجاجات)";
const SKIP = /^(am|pm|days?|hours?|min\w*|يوم|أيام|ايام|ساعة|الساعة)$/i;

export function sort(raw: string, ar: boolean): string[] {
  let t = raw.replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632)).replace(/[إأآ]نا/g, "انا");
  let phone = "";
  t = t.replace(/(?<!\d)01\d(?:[\s-]?\d){8}(?!\d)|\+?\d(?:[\s().-]?\d){8,13}/, (m) => { const d = m.replace(/[^\d+]/g, ""); phone = d.length === 11 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : d; return " , "; });
  const n = t.match(/(?:\bit'?s|\bi'?m|\bi am|\bthis is|\bmy name is|\bname:?|انا|معاك|معك|اسمي|الاسم:?)\s+([A-Za-z\u0621-\u064A]{2,})/i);
  const name = n && !/^(a|the|need|looking|not|for|me|محتاج|محتاجة|عايز|عايزة|أريد|اريد)$/i.test(n[1]) ? n[1][0].toUpperCase() + n[1].slice(1) : "";
  const items = [...t.matchAll(new RegExp(`(\\d{1,3})\\s*(?:${UNIT}\\s+)?(?:of\\s+)?([A-Za-z\\u0621-\\u064A]{2,})`, "gi"))].filter((m) => !SKIP.test(m[2])).slice(0, 4).map((m) => `${m[1]} ${m[2].toLowerCase()}`);
  const day = DAYS.find(([r]) => r.test(t));
  return [name, phone, items.join(ar ? "، " : ", "), day ? day[ar ? 2 : 1] : ""];
}
