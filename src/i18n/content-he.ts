// Hebrew overlay for the two monolingual data files (data/skills.ts,
// data/experience.ts).
//
// Why an overlay instead of translating the data files: those files are the
// machine contract. api/mcp.ts, data/resume.ts (JSON Resume + llms.txt) and
// the grounded chat all read them, and every one of those consumers must stay
// English — a recruiter's tooling, an agent hitting the MCP server and the
// chat's grounding all expect one canonical language. So English stays the
// source of truth and this file supplies the Hebrew *rendering* only.
//
// Every string below is owner-approved verbatim (approval sheet, 2026-09-07,
// artifact 403d7005), EXCEPT the strings changed on 2026-12-25 in the branding
// draft (maccabi, independent, agents, evals, node, solo, the AI tagline):
// those still need her approval before a deploy. Do not reword them here — re-ask her. Owner rulings that
// shape the wording:
//   · company and product names stay English (Maccabi, Browzwear, React, MCP)
//   · (2026-09-07: "AI Product Builder" stayed English; the title was replaced in the 2026-12-25 draft)
//   · CV dates ARE translated to Hebrew
//   · she removed every em dash from the proposals — keep it that way

import type { Lang } from './types';
import type { Capability, CapabilityGroup, CapabilityId } from '../data/skills';
import type { Experience } from '../data/experience';

type CapabilityCopy = { name: string; blurb: string };
type GroupCopy = { label: string; tagline: string };
// `company` is an OVERRIDE, present only where the English value is not a
// real company name. Owner ruling 2026-09-07: brand names (Maccabi, Browzwear,
// Apester, Webcollage / Syndigo, F5 Networks) stay English in both languages;
// "Independent" is an English word, not a brand, so it alone gets translated.
type ExperienceCopy = { role: string; period: string; bullets: string[]; company?: string };

const groupMetaHe: Record<CapabilityGroup, GroupCopy> = {
  ai: {
    label: 'AI',
    tagline: 'ניהול סוכני פיתוח.',
  },
  engineering: {
    label: 'הנדסה',
    tagline: 'עשור של פיתוח אפליקציות ווב שעובדות בייצור.',
  },
  product: {
    label: 'מוצר',
    tagline: 'להחליט מה לבנות ולמה.',
  },
};

const capabilityHe: Record<CapabilityId, CapabilityCopy> = {
  agents: {
    name: 'סוכנים ותהליכים אוטונומיים',
    blurb:
      'תכנון העבודה, חלוקה למשימות מוגדרות והפעלה של כמה סוכני פיתוח במקביל, עם נקודות אישור.',
  },
  mcp: {
    name: 'שרתי MCP',
    blurb:
      'בניית שרתי Model Context Protocol כדי שסוכנים יוכלו להתחבר בבטחה לנתונים ולכלים, כולל האתר הזה.',
  },
  prompt: {
    name: 'הנדסת פרומפטים',
    blurb: 'פרומפטים מובנים, עיצוב דוגמאות והנדסת הקשר שמחזיקים מעמד בייצור.',
  },
  evals: {
    name: 'בדיקה ואיכות',
    blurb:
      'שום דבר שסוכן בנה לא עולה לאוויר על סמך המילה שלו: קודם בדיקות, צילומי מסך ותוצאות מדודות.',
  },
  strategy: {
    name: 'אסטרטגיית מוצר עם AI',
    blurb: 'לזהות איפה AI באמת מוסיף ערך, לתחום את זה, ולהוציא גרסה ראשונה מהר.',
  },
  react: {
    name: 'React ו-TypeScript',
    blurb:
      'עשר שנים בפרונטאנד, React, MobX, TypeScript, SCSS, במוצרים אמיתיים שצוותים אמיתיים משתמשים בהם.',
  },
  node: {
    name: 'Node.js וממשקי API',
    blurb: 'ממשקי API, שרתי סטרימינג ומסדי הנתונים שמאחוריהם (לאתר הזה יש שרת משלו).',
  },
  data: {
    name: 'נתונים וגריפה',
    blurb: 'מידול וגריפה של מאגרי נתונים גדולים (MongoDB, MySQL) עבור מוצרים שהיו צריכים אותם.',
  },
  solo: {
    name: 'תשתית באירוח עצמי',
    blurb: 'Docker, Coolify, רשת פרטית, כניסה אחת לכל האפליקציות וגיבויים שנבדקו, מתיקייה ריקה ועד דומיין חי.',
  },
  'product-thinking': {
    name: 'חשיבת מוצר',
    blurb:
      'שנים של עבודה צמודה עם מחלקת המוצר ב-Browzwear, אני ממסגרת בעיות, לא רק מקבלת משימות.',
  },
  empathy: {
    name: 'אמפתיה למשתמש',
    blurb: 'אני בונה את הדברים שהייתי רוצה שיהיו; הפרויקט הגדול שלי התחיל ככלי לעצמי.',
  },
  roadmap: {
    name: 'מרעיון ועד שחרור',
    blurb: 'לתרגם רעיון מעורפל להיקף עבודה, לאיטרציות ולגרסה שיוצאת לאוויר.',
  },
};

// Keyed by `theme`, which is a closed union and unique per role — unlike the
// company name, which is display copy.
const experienceHe: Record<Experience['theme'], ExperienceCopy> = {
  maccabi: {
    role: 'מפתחת פרונטאנד בכירה',
    period: 'אוקטובר 2025 – היום',
    bullets: [
      'מפתחת צד שרת וצד לקוח בעזרת כלי AI.',
      'מתאימה את תהליכי העבודה של הצוות כך שיותר מהם ירוצו עם AI.',
    ],
  },
  independent: {
    company: 'פרויקטים אישיים',
    role: 'תכנון מערכות ופיתוח עם סוכני AI',
    period: 'דצמבר 2025 – היום',
    bullets: [
      'מתכננת ומובילה את Homebase, פלטפורמה אישית של יותר מ-20 מאגרי קוד (React, TypeScript, Node.js, Docker), שסוכני AI בונים לפי התכניות, הביקורות והאישורים שלי.',
      'הקמתי תהליך עבודה שמריץ עד עשרה סוכנים במקביל: משימות מוגדרות, בדיקה לפני מיזוג, מסירות כתובות ויומן החלטות.',
      'הכול רץ על שרת ביתי: Docker, Coolify, Tailscale, כניסה אחת, שער MCP עם יומן פעולות, וגיבויים ליליים מוצפנים עם תרגילי שחזור.',
    ],
  },
  browzwear: {
    role: 'מפתחת פרונטאנד',
    period: 'פברואר 2021 – ינואר 2025',
    bullets: [
      'תכנון ופיתוח של יכולות לאתרים ב-React + MobX ו-TypeScript.',
      'מימוש ממשק משתמש לתוכנת עיצוב אופנה תלת-ממדית ב-JavaScript + React.',
      'עבודה צמודה עם מחלקת המוצר כדי לייצר איטרציות מהירות על רעיונות חדשים.',
    ],
  },
  apester: {
    role: 'מפתחת פול-סטאק',
    period: 'אוקטובר 2019 – יוני 2020',
    bullets: [
      'בניתי רכיבי מוצר כמו הנגן וה-SDK.',
      'הובלתי פרויקטי אתרים מקצה לקצה.',
      'עבדתי ב-React, TypeScript, AngularJS, SCSS, JavaScript ו-NodeJS, לפי הפרויקט.',
    ],
  },
  webcollage: {
    role: 'מפתחת ווב',
    period: 'דצמבר 2015 – אפריל 2019',
    bullets: [
      'בניתי מערכת פנימית ליצירת דפי נחיתה ב-React וב-NodeJS.',
      'עיצבתי, כתבתי ותחזקתי אתרים ללקוחות מגוונים.',
      'סיפקתי חוויית ווב עקבית בכל הדפדפנים.',
    ],
  },
  f5: {
    role: 'אנליסטית אבטחת מידע וחוקרת נוזקות',
    period: 'נובמבר 2013 – יוני 2015',
    bullets: [
      'איתרתי, ניטרתי והסרתי אתרי פישינג, אזורי איסוף נתונים גנובים וסקריפטים זדוניים, להגנת הלקוחות.',
    ],
  },
};

/** Group label + tagline in the active language. */
export function localizedGroupMeta(
  group: CapabilityGroup,
  lang: Lang,
  fallback: GroupCopy
): GroupCopy {
  return lang === 'he' ? groupMetaHe[group] : fallback;
}

/** Capability name + blurb in the active language. */
export function localizedCapability(cap: Capability, lang: Lang): CapabilityCopy {
  return lang === 'he' ? capabilityHe[cap.id] : { name: cap.name, blurb: cap.blurb };
}

/**
 * Role, period, bullets and the company LINE in the active language. The
 * company falls back to the English value unless the overlay overrides it —
 * only "Independent" does (owner ruling 2026-09-07: real brand names stay
 * English, an English common noun does not).
 */
export function localizedExperience(
  exp: Experience,
  lang: Lang
): Required<Pick<ExperienceCopy, 'role' | 'period' | 'bullets' | 'company'>> {
  if (lang !== 'he') {
    return { role: exp.role, period: exp.period, bullets: exp.bullets, company: exp.company };
  }
  const he = experienceHe[exp.theme];
  return { ...he, company: he.company ?? exp.company };
}
