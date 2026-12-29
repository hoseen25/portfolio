import Projects from "@/components/Projects";
import Query from "@/components/Query";
import { experience, links, skills } from "@/lib/data";
const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="py-16"><h2 className="mb-8 text-3xl font-bold">{title}</h2>{children}</section>);
export default function Home() {
  return (<div className="mx-auto max-w-5xl px-5">
    <nav className="sticky top-0 z-10 flex flex-wrap gap-x-5 gap-y-1 bg-ink/90 py-4 text-sm text-mute backdrop-blur">
      {["about", "skills", "projects", "experience", "contact"].map((s) => <a key={s} href={`#${s}`} className="hover:text-teal">{s}</a>)}</nav>
    <header className="grid items-center gap-10 py-16 md:grid-cols-2">
      <div><h1 className="text-5xl font-bold leading-tight md:text-6xl">Hoseen Mansour</h1>
        <p className="mt-4 text-lg text-mute">Software and Data Engineering student turning raw data into working pipelines. Looking for a student or junior position in software, data/ML or QA.</p>
        <div className="mt-6 flex gap-5 text-teal"><a href="#projects">View projects</a><a href={links.github}>GitHub</a><a href={links.linkedin}>LinkedIn</a></div></div>
      <Query /></header>
    <main>
      <Section id="about" title="About"><p className="max-w-2xl text-mute">I study at Ben-Gurion University of the Negev (B.Sc., expected 2028) and build data pipelines and analytics tools in Python and SQL, including an autonomous data-analyst agent and a real-time API over live market data. I enjoy exploring large datasets, spotting anomalies and automating analysis end to end.</p>
        <p className="mt-4 max-w-2xl text-mute">Coursework: data structures and algorithms, C/C++, operating systems, OOP (89), design patterns, networks and architecture. Independent study: GenAI architectures, autonomous agents, intro to ML.</p></Section>
      <Section id="skills" title="Skills"><dl>{Object.entries(skills).map(([k, v]) => (
        <div key={k} className="grid gap-1 border-t border-white/10 py-4 md:grid-cols-[14rem_1fr]"><dt className="font-semibold text-teal">{k}</dt><dd className="text-mute">{v}</dd></div>))}</dl></Section>
      <Section id="projects" title="Projects"><Projects /></Section>
      <Section id="experience" title="Experience"><ol>{experience.map(([when, what, text]) => (
        <li key={what} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr]"><span className="text-violet">{when}</span><div><h3 className="font-semibold">{what}</h3><p className="text-mute">{text}</p></div></li>))}</ol></Section>
      <Section id="contact" title="Get in touch"><p><a className="text-teal" href={`mailto:${links.email}`}>{links.email}</a></p><p className="mt-2"><a href={`tel:${links.phone}`}>{links.phone}</a></p><p className="mt-2 text-mute">Arabic (native), Hebrew (fluent), English (fluent)</p></Section>
    </main></div>);
}
