/** GitHub Pages serves this repo under /portfolio */
const base = process.env.NODE_ENV === "production" && !process.env.VERCEL ? "/portfolio" : "";
export default { env: { NEXT_PUBLIC_BASE: base }, output: "export", basePath: process.env.NODE_ENV === "production" && !process.env.VERCEL ? "/portfolio" : "", images: { unoptimized: true } };
