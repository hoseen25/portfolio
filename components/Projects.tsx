"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useLang } from "@/components/Lang";
import { links, projects } from "@/lib/data";
const filters = [["all", "All", "הכול"], ["data", "Data and AI", "נתונים ו-AI"], ["systems", "Systems and DevOps", "מערכות ו-DevOps"]] as const;
export default function Projects() {
  const [f, setF] = useState<(typeof filters)[number][0]>("all");
  const { he } = useLang();
  const shown = projects.filter((p) => f === "all" || p.kind === f);
  return (<MotionConfig reducedMotion="user">
    <div className="mb-6 flex flex-wrap gap-2">{filters.map(([id, label, heb]) => (
      <button key={id} onClick={() => setF(id)} aria-pressed={f === id} className="relative rounded-full border border-violet/40 px-4 py-2 text-sm">
        {f === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-violet/30" />}
        <span className="relative">{he ? heb : label}</span></button>))}</div>
    <motion.ul layout><AnimatePresence initial={false}>{shown.map((p) => (
      <motion.li layout key={p.repo} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-t border-white/10">
        <a href={`${links.github}/${p.repo}`} className="group block py-6">
          <h3 className="text-xl font-semibold group-hover:text-teal">{p.name}</h3>
          <p className="mt-2 max-w-2xl text-mute">{he ? p.he : p.text}</p>
          <p className="mt-2 text-sm text-violet"><bdi>{p.tech}</bdi></p></a></motion.li>))}</AnimatePresence></motion.ul>
  </MotionConfig>);
}
