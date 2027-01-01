"use client";
import { MotionConfig, motion, useScroll } from "framer-motion";
import { useLang } from "@/components/Lang";
import Projects from "@/components/Projects";
import { experience, experienceHe, links, skillNames, skills } from "@/lib/data";
const reveal = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.6 } };
const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <motion.section id={id} {...reveal} className="py-20"><h2 className="mb-10 text-4xl font-bold">{title}</h2>{children}</motion.section>);
const nav = [["home", "Home", "בית"], ["about", "About", "אודות"], ["projects", "Projects", "פרויקטים"], ["skills", "Skills", "כישורים"], ["experience", "Experience", "ניסיון"], ["contact", "Contact", "קשר"]];
const btn = "rounded-full px-6 py-3 font-semibold transition hover:scale-105";
export default function Home({ hasCv, hasPhoto }: { hasCv: boolean; hasPhoto: boolean }) {
  const { t, he, toggle } = useLang();
  const { scrollYProgress } = useScroll();
  const base = process.env.NEXT_PUBLIC_BASE;
  return (<MotionConfig reducedMotion="user">
    <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-20 h-1 origin-left bg-teal" />
    <nav className="sticky top-0 z-10 flex flex-wrap justify-center gap-x-6 gap-y-2 bg-ink/85 p-4 text-sm backdrop-blur">
      {nav.map(([id, en, h]) => <a key={id} href={`#${id}`} className="text-mute hover:text-teal">{t(en, h)}</a>)}
      <button onClick={toggle} className="font-semibold text-teal">{he ? "EN" : "עב"}</button></nav>
    <div className="mx-auto max-w-5xl px-5">
      <motion.header id="home" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="flex min-h-[80vh] flex-col items-center justify-center text-center">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity }} className="mb-8 rounded-full bg-gradient-to-br from-violet to-teal p-1">
          {hasPhoto ? <img src={`${base}/profile.jpg`} alt="Hoseen Mansour" className="h-40 w-40 rounded-full object-cover" /> : <div className="flex h-40 w-40 items-center justify-center rounded-full bg-panel text-4xl font-bold">HM</div>}</motion.div>
        <h1 className="bg-gradient-to-r from-violet to-teal bg-clip-text text-5xl font-bold leading-tight text-transparent md:text-7xl">{t("Hoseen Mansour", "חוסין מנסור")}</h1>
        <p className="mt-5 max-w-xl text-lg text-mute">{t("Software and Data Engineering student building with C++, C, Python and test automation. Looking for a software developer student role.", "סטודנט להנדסת תוכנה ונתונים, מפתח ב-C++, C ו-Python ובאוטומציית בדיקות. מחפש משרת סטודנט לפיתוח תוכנה.")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#projects" className={`${btn} bg-teal text-ink`}>{t("View projects", "לפרויקטים")}</a>
          {hasCv && <a href={`${base}/cv.pdf`} download="Hoseen_Mansour_CV.pdf" className={`${btn} border border-violet`}>{t("Download CV", "הורדת קורות חיים")}</a>}
          <a href={links.github} className={`${btn} border border-white/20`}>GitHub</a><a href={links.linkedin} className={`${btn} border border-white/20`}>LinkedIn</a></div>
      </motion.header>
      <main>
        <Section id="about" title={t("About me", "קצת עליי")}><p className="max-w-3xl text-lg text-mute">{t("I study Software and Data Engineering at Ben-Gurion University of the Negev (expected graduation: spring 2028). I enjoy debugging low-level and concurrent code, automating repetitive work and explaining complex problems simply.", "אני לומד הנדסת תוכנה ונתונים באוניברסיטת בן-גוריון בנגב (סיום צפוי: אביב 2028). אני נהנה לדבג קוד Low-Level ומקבילי, להפוך עבודה חוזרת לאוטומטית ולהסביר בעיות מורכבות בפשטות.")}</p></Section>
        <Section id="projects" title={t("Projects", "פרויקטים")}><Projects /></Section>
        <Section id="skills" title={t("Skills", "כישורים")}><div className="grid gap-6 md:grid-cols-3">{Object.entries(skills).map(([k, v]) => (
          <motion.div key={k} whileHover={{ y: -6 }} className="rounded-2xl border border-white/10 bg-panel p-6"><h3 className="font-semibold text-teal">{he ? skillNames[k] : k}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{v.split(", ").map((s) => <li key={s} className="rounded-full bg-violet/20 px-3 py-1 text-sm"><bdi>{s}</bdi></li>)}</ul></motion.div>))}</div></Section>
        <Section id="experience" title={t("Experience", "ניסיון")}><ol className="border-s-2 border-violet/40">{(he ? experienceHe : experience).map(([when, what, text]) => (
          <motion.li key={what} {...reveal} className="ps-6 pb-8"><span className="text-violet">{when}</span><h3 className="font-semibold">{what}</h3><p className="text-mute">{text}</p></motion.li>))}</ol></Section>
        <Section id="contact" title={t("Get in touch", "יצירת קשר")}><a href={`mailto:${links.email}`} className={`${btn} inline-block bg-teal text-ink`}>{links.email}</a>
          <p className="mt-6 text-mute">{t("Arabic (native), Hebrew (fluent), English (fluent)", "ערבית (שפת אם), עברית (שוטפת), אנגלית (שוטפת)")}</p></Section>
      </main>
      <footer dir="ltr" className="border-t border-white/10 py-8 text-center text-sm text-mute">Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.</footer>
    </div></MotionConfig>);
}
