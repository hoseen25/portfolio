"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext({ he: false, toggle: () => {} });
export const useLang = () => { const c = useContext(Ctx); return { ...c, t: (en: string, heb: string) => (c.he ? heb : en) }; };
export function LangProvider({ children }: { children: React.ReactNode }) {
  const [he, setHe] = useState(false);
  useEffect(() => { document.documentElement.lang = he ? "he" : "en"; document.documentElement.dir = he ? "rtl" : "ltr"; }, [he]);
  return <Ctx.Provider value={{ he, toggle: () => setHe(!he) }}>{children}</Ctx.Provider>;
}
