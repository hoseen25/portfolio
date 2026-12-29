import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"], theme: { extend: {
  colors: { ink: "#130f2b", panel: "#1d1842", text: "#f2f0ff", mute: "#aaa4d0", teal: "#46e0d2", violet: "#c77dff" },
  fontFamily: { sans: ["Sora", "system-ui", "sans-serif"], mono: ["'JetBrains Mono'", "monospace"] } } } } satisfies Config;
