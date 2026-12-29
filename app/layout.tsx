import "./globals.css";
export const metadata = { title: "Hoseen Mansour | Software & Data Engineering Student", description: "Data pipelines, analytics tools and autonomous agents in Python, SQL and C++." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono&family=Sora:wght@400;600;700&display=swap" /></head><body>{children}</body></html>);
}
