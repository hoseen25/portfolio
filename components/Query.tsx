"use client";
import { useState } from "react";
import { motion } from "framer-motion";
const rows = [["name", "Hoseen Mansour"], ["focus", "Software & Data Engineering"], ["status", "open to student / junior roles"]];
export default function Query() {
  const [ran, setRan] = useState(false);
  return (<div dir="ltr" className="rounded-xl border border-teal/30 bg-panel p-5 font-mono text-sm">
    <pre dir="ltr" className="whitespace-pre-wrap text-mute">{`SELECT name, focus, status\nFROM engineers\nWHERE name = 'Hoseen Mansour';`}</pre>
    <button onClick={() => setRan(true)} className="mt-4 rounded bg-teal px-4 py-2 font-semibold text-ink">Run query</button>
    <dl className="mt-4 min-h-28" aria-live="polite">{ran && rows.map(([k, v], i) => (
      <motion.div key={k} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }} className="flex gap-4 py-1">
        <dt className="w-16 shrink-0 text-violet">{k}</dt><dd>{v}</dd></motion.div>))}</dl>
  </div>);
}
