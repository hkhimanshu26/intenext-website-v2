import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Megaphone, Palette, Workflow } from "lucide-react";

const tracks = [
  { icon: Code2, title: "Web development", description: "Build the foundations of modern websites and web applications, from page structure and styling to interactive interfaces and responsive layouts.", topics: ["HTML, CSS & JavaScript", "Responsive design", "Front-end frameworks", "Back-end and database fundamentals", "Practical website projects"] },
  { icon: Workflow, title: "Software development", description: "Explore the concepts and practices used to plan, build, test and maintain software applications.", topics: ["Programming fundamentals", "Object-oriented programming", "Application development", "Database design", "APIs, testing and debugging"] },
  { icon: Megaphone, title: "Digital marketing", description: "Understand the channels and techniques organisations use to build visibility and communicate online.", topics: ["Search engine optimisation", "Search and social campaigns", "Content marketing", "Email and digital communication", "Web analytics fundamentals"] },
  { icon: Palette, title: "Graphic design", description: "Develop visual communication skills and learn how design principles support clear, consistent creative work.", topics: ["Design fundamentals", "Typography and colour", "Layout and composition", "Digital graphics", "Portfolio practice"] },
];

export default function TrainingPage() {
  return (
    <main className="overflow-hidden bg-[#fffefa] text-[#191919]">
      <div className="bg-[#171717] text-white"><div className="container-shell flex min-h-9 items-center justify-between gap-4 text-[11px] font-medium tracking-wide text-white/70"><span>Learn. Practise. Keep growing.</span><a href="mailto:info@intenext.in" className="hidden transition hover:text-white sm:block">info@intenext.in ↗</a></div></div>
      <header className="sticky top-0 z-40 border-b border-black/[.06] bg-[#fffefa]/90 backdrop-blur-xl">
        <nav className="container-shell flex h-[76px] items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Intenext home"><span className="grid h-10 w-10 place-items-center rounded-[13px] bg-[#f05a28] text-xl font-black text-white">i</span><span className="text-[1.4rem] font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></span></Link>
          <div className="hidden items-center gap-6 text-[13px] font-semibold text-[#55534f] lg:flex"><Link href="/about" className="hover:text-[#f05a28]">About</Link><Link href="/solutions" className="hover:text-[#f05a28]">Solutions</Link><Link href="/training" className="text-[#e65324]">Training</Link><Link href="/careers" className="hover:text-[#f05a28]">Careers</Link><Link href="/#contact" className="hover:text-[#f05a28]">Contact</Link></div>
          <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#f05a28]">Enquire now <ArrowUpRight size={15}/></Link>
        </nav>
      </header>

      <section className="hero-grid relative isolate"><div className="container-shell py-20 sm:py-28">
        <p className="section-kicker">Training / Learn by doing</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <h1 className="max-w-4xl text-5xl font-black leading-[.98] tracking-[-.075em] sm:text-6xl lg:text-[5.2rem]">Turn curiosity into <span className="font-serif font-medium italic text-[#f05a28]">capability.</span></h1>
          <p className="max-w-xl text-base leading-8 text-[#696761] sm:text-lg">Explore practical learning areas across web and software development, digital marketing and graphic design. Training details and availability can be discussed with the Intenext team.</p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3"><a href="#programs" className="inline-flex items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#d94b1e]">Explore learning areas <ArrowUpRight size={16}/></a><Link href="/careers" className="inline-flex items-center gap-2 rounded-full border border-[#dedbd4] px-6 py-4 text-sm font-bold text-[#252525] hover:border-[#191919]">Explore internships <ArrowRight size={16}/></Link></div>
      </div></section>

      <section id="programs" className="container-shell py-20 sm:py-28">
        <div className="max-w-2xl"><p className="section-kicker">Learning areas</p><h2 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.06em] sm:text-5xl">Build skills with a practical focus.</h2><p className="mt-5 text-sm leading-7 text-[#77736c]">These areas reflect the subjects presented in Intenext's published training information. Specific modules, formats, schedules and fees should be confirmed directly.</p></div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">{tracks.map(({icon: Icon,title,description,topics},i)=><article key={title} className="rounded-[1.6rem] border border-[#eae7e0] bg-white p-7 sm:p-8"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff1eb] text-[#e65324]"><Icon size={22}/></span><span className="text-xs font-bold tracking-widest text-[#c5c0b7]">0{i+1}</span></div><h3 className="mt-7 text-2xl font-extrabold tracking-[-.04em]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#77736c]">{description}</p><ul className="mt-6 grid gap-2 border-t border-[#efede8] pt-5 sm:grid-cols-2">{topics.map(t=><li key={t} className="flex items-start gap-2 text-xs font-semibold text-[#55534f]"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f05a28]"/>{t}</li>)}</ul></article>)}</div>
      </section>

      <section className="bg-[#f5f2ec] py-20 sm:py-24"><div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="section-kicker">Who can enquire</p><h2 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.06em]">Learning can start at different stages.</h2></div><div className="grid gap-3 sm:grid-cols-2">{[["Students & graduates","Build a foundation and explore practical skills."],["Working professionals","Refresh or extend your technical and digital knowledge."],["Freelancers & entrepreneurs","Develop skills that support independent projects and business needs."],["Teams & organisations","Discuss learning requirements for a group or workplace."]].map(([title,desc])=><article key={title} className="rounded-2xl border border-[#e4dfd5] bg-[#fffefa] p-6"><h3 className="font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#77736c]">{desc}</p></article>)}</div></div></section>

      <section className="container-shell py-20 sm:py-24"><div className="rounded-[2rem] bg-[#20201f] px-7 py-12 text-white sm:px-12 sm:py-14"><p className="section-kicker !text-[#f28a63]">Take the next step</p><div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><h2 className="max-w-2xl text-3xl font-black leading-tight tracking-[-.055em] sm:text-4xl">Want to know about a training programme?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/55">Ask about current programmes, eligibility, delivery format, schedules and fees.</p></div><a href="mailto:info@intenext.in?subject=Training%20Enquiry" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white hover:bg-[#d94b1e]">Email a training enquiry <ArrowUpRight size={16}/></a></div></div></section>

      <footer className="bg-[#171716] py-10 text-white"><div className="container-shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><Link href="/" className="text-2xl font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></Link><div className="flex flex-wrap gap-5 text-xs font-semibold text-white/55"><Link href="/about">About</Link><Link href="/solutions">Solutions</Link><Link href="/careers">Careers</Link><Link href="/#contact">Contact</Link></div><span className="text-[11px] text-white/35">© {new Date().getFullYear()} Intenext. Website redesign concept.</span></div></footer>
    </main>
  );
}
