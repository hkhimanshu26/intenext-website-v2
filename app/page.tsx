import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Building2, Check,
  Code2, Cpu, Globe2, Layers3, Megaphone, Menu, MonitorSmartphone,
  Network, ShieldCheck, Smartphone, Workflow, Zap
} from "lucide-react";

const services = [
  { icon: Code2, number: "01", title: "Web design & development", text: "Responsive websites and digital experiences shaped around your audience and goals.", tag: "Digital presence" },
  { icon: Cpu, number: "02", title: "Software solutions", text: "Purpose-built applications that bring information, people and everyday operations together.", tag: "Business systems" },
  { icon: Megaphone, number: "03", title: "Digital marketing", text: "Search, content and digital campaigns that help your organisation reach the right people.", tag: "Digital growth" },
  { icon: Building2, number: "04", title: "E-governance", text: "Digital workflows and service platforms for institutions and public-facing organisations.", tag: "Public services" },
  { icon: Smartphone, number: "05", title: "Mobile applications", text: "Useful mobile experiences that make services and information easier to access.", tag: "Connected access" },
  { icon: Layers3, number: "06", title: "UI/UX & automation", text: "Thoughtful interfaces and streamlined processes that make complex work feel simpler.", tag: "Better experiences" },
];

const steps = [
  ["01", "Discover", "We listen, ask the right questions and understand the people and process behind the brief."],
  ["02", "Define", "We agree on priorities, shape the experience and map a practical delivery plan."],
  ["03", "Deliver", "We design, build and review the solution with clear communication along the way."],
  ["04", "Evolve", "We help improve the product as your organisation, users and needs change."],
];

const focusAreas = ["Business websites", "Custom software", "Digital campaigns", "E-governance", "Mobile applications", "Workflow automation"];

export default function HomePage() {
  return (
    <main id="home" className="overflow-hidden">
      <div className="bg-[#171717] text-white">
        <div className="container-shell flex min-h-9 items-center justify-between gap-4 text-[11px] font-medium tracking-wide text-white/70">
          <span>Technology, thoughtfully put to work.</span>
          <a href="mailto:info@intenext.in" className="hidden transition hover:text-white sm:block">info@intenext.in <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-black/[.06] bg-[#fffefa]/90 backdrop-blur-xl">
        <nav className="container-shell flex h-[76px] items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Intenext home">
            <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-[#f05a28] text-xl font-black text-white">i</span>
            <span className="text-[1.4rem] font-black tracking-[-.07em] text-[#191919]">intenext<span className="text-[#f05a28]">.</span></span>
          </Link>
          <div className="hidden items-center gap-8 text-[13px] font-semibold text-[#55534f] lg:flex">
            <a href="/about" className="nav-link">About</a>
            <a href="/solutions" className="nav-link">Solutions</a>
            <a href="#approach" className="nav-link">Our approach</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#f05a28] sm:inline-flex">
            Start a project <ArrowUpRight size={15}/>
          </a>
          <details className="relative lg:hidden">
            <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border border-black/10 text-[#191919]" aria-label="Open navigation"><Menu size={19}/></summary>
            <div className="absolute right-0 top-14 flex w-56 flex-col gap-1 rounded-2xl border border-black/10 bg-white p-3 shadow-xl">
              <a className="mobile-link" href="/about">About</a><a className="mobile-link" href="/solutions">Solutions</a><a className="mobile-link" href="#approach">Our approach</a><a className="mobile-link" href="#contact">Contact</a>
            </div>
          </details>
        </nav>
      </header>

      <section className="hero-grid relative isolate bg-[#fffefa]">
        <div className="container-shell grid min-h-[690px] items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#f4c5b4] bg-[#fff4ef] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#bd4824]">
              <span className="h-2 w-2 rounded-full bg-[#f05a28]"/> Ideas into digital impact
            </div>
            <h1 className="max-w-[720px] text-[3.25rem] font-black leading-[.99] tracking-[-.075em] text-[#191919] sm:text-6xl lg:text-[5.35rem]">
              Make your next move <span className="font-serif font-medium italic tracking-[-.065em] text-[#f05a28]">digital.</span>
            </h1>
            <p className="mt-8 max-w-[530px] text-[16px] leading-[1.9] text-[#696761] sm:text-lg">
              We bring strategy, design and technology together to create useful digital experiences for businesses, institutions and communities.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="/solutions" className="group inline-flex items-center gap-4 rounded-full bg-[#f05a28] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-orange-900/10 transition hover:-translate-y-1 hover:bg-[#d94b1e]">Explore our solutions <ArrowUpRight size={17} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></a>
              <a href="/about" className="inline-flex items-center gap-2 rounded-full border border-[#dedbd4] px-7 py-4 text-sm font-bold text-[#252525] transition hover:border-[#191919]">Get to know us <ArrowDownRight size={16}/></a>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#e8e4dc] pt-6 text-[11px] font-bold uppercase tracking-[.12em] text-[#77736c]">
              <span>People-first thinking</span><span className="text-[#f05a28]">/</span><span>Purposeful technology</span><span className="text-[#f05a28]">/</span><span>Practical outcomes</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-[#f9dfd3] blur-2xl"/>
            <div className="absolute -bottom-8 -left-8 h-44 w-44 rounded-full border border-[#e9c9bb]"/>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#20201f] p-5 text-white shadow-[0_30px_90px_-35px_rgba(31,25,20,.45)] sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#f05a28]"/><span className="text-[10px] font-bold uppercase tracking-[.2em] text-white/55">The connected picture</span></div>
                <span className="text-[10px] text-white/35">INTENEXT / 01</span>
              </div>
              <div className="relative my-6 min-h-[300px] overflow-hidden rounded-[1.4rem] bg-[#292927] p-5 sm:p-7">
                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10"/>
                <div className="absolute -right-4 -top-8 h-40 w-40 rounded-full border border-white/10"/>
                <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-between">
                  <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#f5a184]">One partner. Multiple possibilities.</p><h2 className="mt-5 max-w-xs text-4xl font-black leading-[1.04] tracking-[-.06em] sm:text-[2.8rem]">Technology that connects the dots.</h2></div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[["Web & software", Code2],["Digital growth", Megaphone],["Public services", Building2],["Connected systems", Network]].map(([label, Icon]) => <div key={label as string} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.055] px-3 py-3"><Icon size={16} className="shrink-0 text-[#f28a63]"/><span className="text-[11px] font-semibold text-white/80">{label as string}</span></div>)}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[.16em] text-white/40"><span>Strategy · Design · Technology</span><ArrowUpRight size={15}/></div>
            </div>
            <div className="absolute -bottom-7 right-5 hidden rounded-2xl border border-[#e9e2d9] bg-white px-5 py-4 shadow-xl sm:block"><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#969087]">Our focus</p><p className="mt-1 text-sm font-extrabold text-[#222]">Useful by design.</p></div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-[#f5f2ec] py-24 sm:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div><p className="section-kicker">01 / A little about us</p><h2 className="mt-6 max-w-xl text-4xl font-black leading-[1.08] tracking-[-.06em] text-[#1b1b1a] sm:text-5xl">Technology should make progress feel possible.</h2></div>
          <div className="pt-2 lg:pt-10"><p className="max-w-2xl text-lg leading-[1.9] text-[#66635d]">Intenext works across digital experiences, software and technology-led services. We start by understanding real needs, then bring the right people and tools together to shape solutions that are useful, accessible and built with purpose.</p>
            <div className="mt-9 grid grid-cols-2 gap-4 border-t border-[#ded9cf] pt-6 sm:grid-cols-3">{focusAreas.map((item) => <div key={item} className="flex items-center gap-2 text-xs font-bold text-[#45433e]"><Check size={14} className="text-[#f05a28]"/>{item}</div>)}</div>
            <a href="https://intenext.in/" target="_blank" rel="noreferrer" className="mt-9 inline-flex items-center gap-2 text-sm font-extrabold text-[#d94b1e] hover:gap-3">Explore the existing Intenext website <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section id="services" className="container-shell py-24 sm:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="section-kicker">02 / What we do</p><h2 className="mt-5 max-w-2xl text-4xl font-black leading-[1.06] tracking-[-.06em] text-[#1b1b1a] sm:text-5xl">A broad toolkit. A clear purpose.</h2></div><p className="max-w-sm text-sm leading-7 text-[#77736c]">From a first digital presence to connected platforms, we help turn complex requirements into practical solutions.</p></div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{services.map(({icon: Icon, number, title, text, tag}) => <article key={number} className="service-card group flex min-h-[280px] flex-col rounded-[1.6rem] border border-[#eae7e0] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f0b59e] hover:shadow-[0_22px_55px_-35px_rgba(36,25,18,.28)]"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff1eb] text-[#e65324] transition group-hover:bg-[#f05a28] group-hover:text-white"><Icon size={22}/></span><span className="text-xs font-bold tracking-widest text-[#c5c0b7]">{number}</span></div><p className="mt-7 text-[10px] font-extrabold uppercase tracking-[.17em] text-[#d45a34]">{tag}</p><h3 className="mt-2 text-xl font-extrabold tracking-[-.035em] text-[#20201f]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#77736c]">{text}</p><a href="#contact" className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-extrabold text-[#292825] transition group-hover:text-[#e65324]">Talk to us <ArrowUpRight size={14}/></a></article>)}</div>
      </section>

      <section className="bg-[#20201f] py-20 text-white sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div><p className="section-kicker !text-[#f28a63]">Built around your needs</p><h2 className="mt-5 text-4xl font-black leading-[1.08] tracking-[-.06em] sm:text-5xl">Different challenges. One thoughtful approach.</h2><p className="mt-6 max-w-md text-sm leading-7 text-white/55">The right solution begins with the right questions. We keep collaboration and clarity at the centre of the process.</p></div>
          <div className="grid gap-3 sm:grid-cols-2">{[["Listen first","Understand the people, goals and context."],["Keep it clear","Make priorities and next steps visible."],["Build with care","Focus on usability, quality and reliability."],["Learn and improve","Make room for feedback and iteration."]].map(([title, body], i) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[.04] p-5"><span className="text-xs font-bold text-[#f28a63]">0{i+1}</span><h3 className="mt-5 text-lg font-extrabold">{title}</h3><p className="mt-2 text-xs leading-6 text-white/50">{body}</p></div>)}</div>
        </div>
      </section>

      <section id="approach" className="container-shell py-24 sm:py-28">
        <div className="max-w-2xl"><p className="section-kicker">03 / How we work</p><h2 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.06em] text-[#1b1b1a] sm:text-5xl">From first conversation to forward momentum.</h2></div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([number, title, description]) => <div key={number} className="border-t border-[#dedbd4] pt-6"><span className="text-sm font-extrabold text-[#f05a28]">{number}</span><h3 className="mt-7 text-2xl font-black tracking-[-.04em] text-[#20201f]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#77736c]">{description}</p></div>)}</div>
      </section>

      <section id="contact" className="container-shell pb-24 sm:pb-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#fff0e9] px-7 py-14 sm:px-14 sm:py-16">
          <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border-[48px] border-[#f9dfd3]"/>
          <div className="relative z-10 max-w-2xl"><p className="section-kicker">04 / Start a conversation</p><h2 className="mt-5 text-4xl font-black leading-[1.04] tracking-[-.06em] text-[#1b1b1a] sm:text-6xl">Have a challenge worth solving?</h2><p className="mt-6 max-w-lg text-sm leading-7 text-[#6d625c]">Tell us what you are looking to build, improve or bring online. Let&apos;s explore the next step together.</p><div className="mt-9 flex flex-wrap gap-3"><a href="mailto:info@intenext.in" className="inline-flex items-center gap-2 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#d94b1e]">Email Intenext <ArrowUpRight size={16}/></a><a href="tel:+917352000666" className="inline-flex items-center gap-2 rounded-full border border-[#e7c6b8] bg-white/70 px-6 py-4 text-sm font-extrabold text-[#292522] transition hover:border-[#f05a28]">Call +91 73520 00666 <ArrowDownRight size={16}/></a></div></div>
        </div>
      </section>

      <footer className="bg-[#171716] py-12 text-white">
        <div className="container-shell grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div><p className="text-2xl font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></p><p className="mt-3 max-w-xs text-xs leading-6 text-white/45">Technology and digital solutions, thoughtfully put to work.</p></div>
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/35">Explore</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a className="footer-link" href="/about">About</a><a className="footer-link" href="/solutions">Solutions</a><a className="footer-link" href="#approach">Our approach</a></div></div>
          <div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/35">Get in touch</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65"><a className="footer-link" href="mailto:info@intenext.in">info@intenext.in</a><a className="footer-link" href="tel:+917352000666">+91 73520 00666</a><a className="footer-link" href="https://intenext.in/" target="_blank" rel="noreferrer">Current website ↗</a></div></div>
        </div>
        <div className="container-shell mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/35 sm:flex-row"><span>© {new Date().getFullYear()} Intenext. Website redesign concept.</span><a href="#home" className="transition hover:text-white">Back to top ↑</a></div>
      </footer>
    </main>
  );
}
