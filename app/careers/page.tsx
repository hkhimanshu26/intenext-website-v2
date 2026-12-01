import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Megaphone, Palette, Users } from "lucide-react";

const opportunities = [
  { icon: Code2, title: "Full-stack development", description: "Explore frontend, backend and database fundamentals while contributing to web application work.", type: "Internship area" },
  { icon: Palette, title: "UI/UX design", description: "Develop user-focused layouts, wireframes and interface concepts for digital experiences.", type: "Internship area" },
  { icon: Megaphone, title: "Digital marketing", description: "Learn about SEO, social media, content creation and digital campaign analysis.", type: "Internship area" },
  { icon: BriefcaseBusiness, title: "Business development", description: "Explore prospect research, lead generation, client communication and business relationships.", type: "Career area" },
];

export default function CareersPage() {
  return (
    <main className="overflow-hidden bg-[#fffefa] text-[#191919]">
      <div className="bg-[#171717] text-white"><div className="container-shell flex min-h-9 items-center justify-between gap-4 text-[11px] font-medium tracking-wide text-white/70"><span>Build your next chapter with Intenext.</span><a href="mailto:info@intenext.in" className="hidden transition hover:text-white sm:block">info@intenext.in ↗</a></div></div>
      <header className="sticky top-0 z-40 border-b border-black/[.06] bg-[#fffefa]/90 backdrop-blur-xl">
        <nav className="container-shell flex h-[76px] items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Intenext home"><span className="grid h-10 w-10 place-items-center rounded-[13px] bg-[#f05a28] text-xl font-black text-white">i</span><span className="text-[1.4rem] font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></span></Link>
          <div className="hidden items-center gap-6 text-[13px] font-semibold text-[#55534f] lg:flex"><Link href="/about" className="hover:text-[#f05a28]">About</Link><Link href="/solutions" className="hover:text-[#f05a28]">Solutions</Link><Link href="/training" className="hover:text-[#f05a28]">Training</Link><Link href="/careers" className="text-[#e65324]">Careers</Link><Link href="/#contact" className="hover:text-[#f05a28]">Contact</Link></div>
          <a href="mailto:info@intenext.in?subject=Career%20Enquiry" className="inline-flex items-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#f05a28]">Get in touch <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <section className="hero-grid relative isolate"><div className="container-shell py-20 sm:py-28">
        <p className="section-kicker">Careers / Join the team</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end"><h1 className="max-w-4xl text-5xl font-black leading-[.98] tracking-[-.075em] sm:text-6xl lg:text-[5.2rem]">Bring your ideas. <span className="font-serif font-medium italic text-[#f05a28]">Grow</span> your skills.</h1><p className="max-w-xl text-base leading-8 text-[#696761] sm:text-lg">Explore career and internship pathways across technology, design, digital marketing and business. Share your interests with the Intenext team.</p></div>
        <div className="mt-10 flex flex-wrap gap-3"><a href="#opportunities" className="inline-flex items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white hover:bg-[#d94b1e]">Explore opportunities <ArrowUpRight size={16}/></a><Link href="/training" className="inline-flex items-center gap-2 rounded-full border border-[#dedbd4] px-6 py-4 text-sm font-bold text-[#252525] hover:border-[#191919]">Explore training <ArrowRight size={16}/></Link></div>
      </div></section>

      <section id="opportunities" className="container-shell py-20 sm:py-28"><div className="max-w-2xl"><p className="section-kicker">Areas to explore</p><h2 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.06em] sm:text-5xl">Different skills. Shared curiosity.</h2><p className="mt-5 text-sm leading-7 text-[#77736c]">The following areas are based on roles and internship disciplines published on Intenext's existing website. They are areas of interest, not confirmation that a vacancy is currently open.</p></div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">{opportunities.map(({icon:Icon,title,description,type},i)=><article key={title} className="rounded-[1.6rem] border border-[#eae7e0] bg-white p-7 sm:p-8"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff1eb] text-[#e65324]"><Icon size={22}/></span><span className="rounded-full bg-[#f5f2ec] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#77736c]">{type}</span></div><h3 className="mt-7 text-2xl font-extrabold tracking-[-.04em]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#77736c]">{description}</p></article>)}</div>
      </section>

      <section className="bg-[#f5f2ec] py-20 sm:py-24"><div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="section-kicker">The application journey</p><h2 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.06em]">Make your interest known.</h2></div><div className="grid gap-3 sm:grid-cols-3">{[["01","Introduce yourself","Share your background, interests and the kind of opportunity you are looking for."],["02","Share your work","Include a resume and, where relevant, links to projects or a portfolio."],["03","Hear back","The team can advise whether a suitable opportunity and next step are available."]].map(([n,t,d])=><article key={n} className="rounded-2xl border border-[#e4dfd5] bg-[#fffefa] p-6"><span className="text-xs font-extrabold text-[#e65324]">{n}</span><h3 className="mt-5 font-extrabold">{t}</h3><p className="mt-2 text-sm leading-6 text-[#77736c]">{d}</p></article>)}</div></div></section>

      <section className="container-shell py-20 sm:py-24"><div className="rounded-[2rem] bg-[#20201f] px-7 py-12 text-white sm:px-12 sm:py-14"><p className="section-kicker !text-[#f28a63]">Apply or enquire</p><div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><h2 className="max-w-2xl text-3xl font-black leading-tight tracking-[-.055em] sm:text-4xl">Interested in working or interning with us?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/55">Email your resume, a short introduction and relevant project or portfolio links. Ask the team to confirm current openings, eligibility and the application process.</p></div><a href="mailto:info@intenext.in?subject=Career%20or%20Internship%20Enquiry" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white hover:bg-[#d94b1e]">Email your application <ArrowUpRight size={16}/></a></div></div></section>

      <footer className="bg-[#171716] py-10 text-white"><div className="container-shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><Link href="/" className="text-2xl font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></Link><div className="flex flex-wrap gap-5 text-xs font-semibold text-white/55"><Link href="/about">About</Link><Link href="/solutions">Solutions</Link><Link href="/training">Training</Link><Link href="/#contact">Contact</Link></div><span className="text-[11px] text-white/35">© {new Date().getFullYear()} Intenext. Website redesign concept.</span></div></footer>
    </main>
  );
}
