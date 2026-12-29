"use client";
import { useLang } from "@/components/Lang";
import Projects from "@/components/Projects";
import Query from "@/components/Query";
import { experience, experienceHe, links, skillNames, skills } from "@/lib/data";
const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="py-16"><h2 className="mb-8 text-3xl font-bold">{title}</h2>{children}</section>);
export default function Home({ hasCv, hasPhoto }: { hasCv: boolean; hasPhoto: boolean }) {
  const { t, he, toggle } = useLang();
  const base = process.env.NEXT_PUBLIC_BASE;
  return (<div className="mx-auto max-w-5xl px-5">
    <nav className="sticky top-0 z-10 flex flex-wrap gap-x-5 gap-y-1 bg-ink/90 py-4 text-sm text-mute backdrop-blur">
      {[["about", "אודות"], ["skills", "כישורים"], ["projects", "פרויקטים"], ["experience", "ניסיון"], ["contact", "יצירת קשר"]].map(([s, h]) => <a key={s} href={`#${s}`} className="hover:text-teal">{t(s, h)}</a>)}
      <button onClick={toggle} className="ms-auto font-semibold text-teal">{he ? "English" : "עברית"}</button></nav>
    <header className="grid items-center gap-10 py-16 md:grid-cols-2">
      <div>{hasPhoto && <img src={`${base}/profile.jpg`} alt="Hoseen Mansour" className="mb-6 h-32 w-32 rounded-full border-2 border-teal object-cover" />}<h1 className="text-5xl font-bold leading-tight md:text-6xl">{t("Hoseen Mansour", "חוסין מנסור")}</h1>
        <p className="mt-4 text-lg text-mute">{t('Software and Data Engineering student turning raw data into working pipelines. Looking for a student or junior position in software, data/ML or QA.', 'סטודנט להנדסת תוכנה ונתונים שהופך נתונים גולמיים לצינורות עיבוד שעובדים. מחפש משרת סטודנט או ג׳וניור בתוכנה, בדאטה/ML או ב-QA.')}</p>
        <div className="mt-6 flex gap-5 text-teal"><a href="#projects">{t("View projects", "לפרויקטים")}</a>{hasCv && <a href={`${base}/cv.pdf`} download="Hoseen_Mansour_CV.pdf">{t("Download CV", "הורדת קורות חיים")}</a>}<a href={links.github}>GitHub</a><a href={links.linkedin}>LinkedIn</a></div></div>
      <Query /></header>
    <main>
      <Section id="about" title={t("About", "אודות")}><p className="max-w-2xl text-mute">{t('I study at Ben-Gurion University of the Negev (B.Sc., expected 2028) and build data pipelines and analytics tools in Python and SQL, including an autonomous data-analyst agent and a real-time API over live market data. I enjoy exploring large datasets, spotting anomalies and automating analysis end to end.', 'אני לומד באוניברסיטת בן-גוריון בנגב (תואר ראשון, סיום צפוי ב-2028) ובונה צינורות נתונים וכלי ניתוח ב-Python ו-SQL, בהם סוכן אוטונומי לניתוח נתונים ו-API בזמן אמת על נתוני שוק. אני נהנה לחקור מאגרי נתונים גדולים, לזהות חריגות ולהפוך ניתוח לאוטומטי מקצה לקצה.')}</p>
        <p className="mt-4 max-w-2xl text-mute">{t('Coursework: data structures and algorithms, C/C++, operating systems, OOP (89), design patterns, networks and architecture. Independent study: GenAI architectures, autonomous agents, intro to ML.', 'קורסים: מבני נתונים ואלגוריתמים, C/C++, מערכות הפעלה, תכנות מונחה עצמים (89), תבניות עיצוב, רשתות וארכיטקטורה. למידה עצמית: ארכיטקטורות GenAI, סוכנים אוטונומיים ומבוא ל-ML.')}</p></Section>
      <Section id="skills" title={t("Skills", "כישורים")}><dl>{Object.entries(skills).map(([k, v]) => (
        <div key={k} className="grid gap-1 border-t border-white/10 py-4 md:grid-cols-[14rem_1fr]"><dt className="font-semibold text-teal">{he ? skillNames[k] : k}</dt><dd className="text-mute">{v}</dd></div>))}</dl></Section>
      <Section id="projects" title={t("Projects", "פרויקטים")}><Projects /></Section>
      <Section id="experience" title={t("Experience", "ניסיון")}><ol>{(he ? experienceHe : experience).map(([when, what, text]) => (
        <li key={what} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr]"><span className="text-violet">{when}</span><div><h3 className="font-semibold">{what}</h3><p className="text-mute">{text}</p></div></li>))}</ol></Section>
      <Section id="contact" title={t("Get in touch", "יצירת קשר")}><p><a className="text-teal" href={`mailto:${links.email}`}>{links.email}</a></p><p className="mt-2"><a dir="ltr" href={`tel:${links.phone}`}>{links.phone}</a></p><p className="mt-2 text-mute">{t('Arabic (native), Hebrew (fluent), English (fluent)', 'ערבית (שפת אם), עברית (שוטפת), אנגלית (שוטפת)')}</p></Section>
    </main></div>);
}
