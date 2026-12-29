/** GitHub Pages serves this repo under /portfolio */
const base = process.env.NODE_ENV === "production" ? "/portfolio" : "";
export default { env: { NEXT_PUBLIC_BASE: base }, output: "export", basePath: process.env.NODE_ENV === "production" ? "/portfolio" : "", images: { unoptimized: true } };
