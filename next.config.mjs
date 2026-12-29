/** GitHub Pages serves this repo under /portfolio */
export default { output: "export", basePath: process.env.NODE_ENV === "production" ? "/portfolio" : "", images: { unoptimized: true } };
