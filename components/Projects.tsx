"use client";
import { motion } from "framer-motion";
import { useLang } from "@/components/Lang";
import { links, projects } from "@/lib/data";
const art = { data: "M10 60V40M30 60V20M50 60V32M70 60V8", systems: "M10 15h25v20h30M10 50h35V35M65 35v20" };
export default function Projects() {
  const { he, t } = useLang();
  return (<ul className="grid gap-6 md:grid-cols-2">{projects.map((p, i) => (
    <motion.li key={p.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 2) * 0.12 }} whileHover={{ y: -8 }} className="overflow-hidden rounded-2xl border border-white/10 bg-panel hover:border-teal/60">
      {p.img ? <a href={`${process.env.NEXT_PUBLIC_BASE}/projects/${p.img}.webp`}><img src={`${process.env.NEXT_PUBLIC_BASE}/projects/${p.img}.webp`} alt={p.name} loading="lazy" className="aspect-video w-full bg-white object-contain" /></a> : (
      <svg viewBox="0 0 80 70" aria-hidden="true" className="h-32 w-full bg-gradient-to-br from-violet/30 to-teal/20">
        <motion.path d={art[p.kind]} fill="none" stroke="#46e0d2" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} /></svg>)}
      <div className="p-6"><h3 className="text-xl font-semibold">{p.name}</h3>
        <p className="mt-2 text-mute">{he ? p.he : p.text}</p><p className="mt-3 text-sm text-violet"><bdi>{p.tech}</bdi></p>
        {p.repo && <a href={`${links.github}/${p.repo}`} className="mt-4 inline-block text-teal">{t("View code", "לקוד")}</a>}</div>
    </motion.li>))}</ul>);
}
