import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Globe2,
  Layers3,
  Megaphone,
  Smartphone,
  Workflow,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Design & Development",
    description: "Responsive digital experiences designed around your users and business goals.",
  },
  {
    icon: Cpu,
    title: "Software Solutions",
    description: "Purpose-built software that helps teams organise work and operate more efficiently.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Digital strategy, search visibility and campaigns that help brands reach their audience.",
  },
  {
    icon: Workflow,
    title: "E-Governance",
    description: "Digital workflows and public-service solutions for institutions and organisations.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Useful mobile experiences that connect services with people wherever they are.",
  },
  {
    icon: Layers3,
    title: "UI/UX & Automation",
    description: "Clear interfaces and streamlined processes that reduce friction in everyday work.",
  },
];

const capabilities = [
  ["01", "Understand", "We learn about your organisation, audience and the problem to solve."],
  ["02", "Plan", "We shape the right approach, scope and delivery milestones together."],
  ["03", "Build", "We design, develop and review the solution with care."],
  ["04", "Improve", "We help you refine the experience as needs evolve."],
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <div className="border-b border-slate-100 bg-slate-950 text-white">
        <div className="container-shell flex min-h-9 items-center justify-between gap-4 text-xs text-slate-300">
          <span>Technology for a more connected future</span>
          <a className="hidden transition hover:text-white sm:inline" href="mailto:info@intenext.in">info@intenext.in</a>
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b border-slate-100/80 bg-white/90 backdrop-blur-xl">
        <nav className="container-shell flex h-[78px] items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Intenext home">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-lg font-black text-white">i</span>
            <span className="text-[1.35rem] font-black tracking-tight text-ink">intenext<span className="text-brand">.</span></span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-semibold text-slate-600 lg:flex">
            <a href="#home" className="transition hover:text-brand">Home</a>
            <a href="#about" className="transition hover:text-brand">About</a>
            <a href="#services" className="transition hover:text-brand">Solutions</a>
            <a href="#approach" className="transition hover:text-brand">Our Approach</a>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition hover:bg-brand">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <section id="home" className="relative isolate">
        <div className="absolute -right-32 -top-20 -z-10 h-[520px] w-[520px] rounded-full bg-orange-100/70 blur-3xl" />
        <div className="container-shell grid min-h-[650px] items-center gap-14 py-20 lg:grid-cols-[1.08fr_.92fr] lg:py-24">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[.13em] text-brand-dark">
              <span className="h-2 w-2 rounded-full bg-brand" /> Ideas into digital impact
            </div>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.06] tracking-[-.055em] text-ink sm:text-6xl lg:text-[4.45rem]">
              Build what&apos;s next. <span className="text-brand">Make it matter.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted">
              We bring technology, thoughtful design and practical digital solutions together to help businesses and institutions move forward.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#services" className="inline-flex items-center gap-3 rounded-full bg-brand px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:bg-brand-dark">
                Explore solutions <ArrowRight size={17} />
              </a>
              <a href="#about" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-extrabold text-ink transition hover:border-ink">
                Discover Intenext <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-200 pt-7 text-sm text-slate-500">
              <span className="font-semibold text-ink">People-first thinking</span>
              <span className="hidden h-1 w-1 rounded-full bg-brand sm:block" />
              <span className="font-semibold text-ink">Purposeful technology</span>
              <span className="hidden h-1 w-1 rounded-full bg-brand sm:block" />
              <span className="font-semibold text-ink">Long-term partnership</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="absolute -left-7 top-14 h-28 w-28 rounded-[2rem] border border-orange-200 bg-orange-50" />
            <div className="absolute -bottom-7 right-2 h-36 w-36 rounded-full border-[22px] border-slate-100" />
            <div className="relative rounded-[2rem] bg-slate-950 p-5 shadow-2xl shadow-slate-900/20 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex gap-2"><span className="h-2.5 w-2.5 rounded-full bg-red-400"/><span className="h-2.5 w-2.5 rounded-full bg-amber-300"/><span className="h-2.5 w-2.5 rounded-full bg-emerald-400"/></div>
                <span className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">Digital ecosystem</span>
              </div>
              <div className="grid grid-cols-2 gap-3 py-7">
                <div className="col-span-2 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 p-6 text-white">
                  <Globe2 size={27} />
                  <p className="mt-8 text-2xl font-extrabold tracking-tight">Ideas, connected.</p>
                  <p className="mt-1 text-sm text-orange-100">One partner. Multiple possibilities.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.06] p-5 text-white">
                  <Code2 size={23} className="text-orange-400"/>
                  <p className="mt-5 font-bold">Digital products</p>
                  <p className="mt-1 text-xs text-slate-400">Designed to work</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.06] p-5 text-white">
                  <Workflow size={23} className="text-orange-400"/>
                  <p className="mt-5 font-bold">Connected systems</p>
                  <p className="mt-1 text-xs text-slate-400">Built for progress</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-500">
                <span>Strategy · Design · Technology</span><ArrowUpRight size={15}/>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-surface py-24">
        <div className="container-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="section-kicker">A little about us</p>
            <h2 className="mt-5 text-4xl font-black leading-tight tracking-[-.04em] text-ink sm:text-5xl">Technology should move people forward.</h2>
          </div>
          <div className="max-w-2xl lg:pb-1">
            <p className="text-lg leading-8 text-slate-600">Intenext works across digital experiences, software and technology-led services. Our focus is to understand real needs and shape solutions that are useful, accessible and built with purpose.</p>
            <a href="https://intenext.in/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-brand hover:text-brand-dark">Visit the current website <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section id="services" className="container-shell py-24">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div><p className="section-kicker">What we do</p><h2 className="mt-4 max-w-2xl text-4xl font-black tracking-[-.04em] text-ink sm:text-5xl">Solutions for the way you work.</h2></div>
          <p className="max-w-sm leading-7 text-muted">A connected set of capabilities to help turn challenges into practical digital experiences.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return <article key={service.title} className="group rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-soft">
              <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-brand"><Icon size={23}/></span><span className="text-xs font-bold text-slate-300">0{index + 1}</span></div>
              <h3 className="mt-8 text-xl font-extrabold tracking-tight text-ink">{service.title}</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">{service.description}</p>
              <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink transition group-hover:text-brand">Discuss this solution <ArrowUpRight size={15}/></a>
            </article>;
          })}
        </div>
      </section>

      <section id="approach" className="bg-slate-950 py-24 text-white">
        <div className="container-shell">
          <p className="section-kicker">How we work</p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className="max-w-xl text-4xl font-black tracking-[-.04em] sm:text-5xl">Good work starts with understanding.</h2><p className="max-w-sm leading-7 text-slate-400">A clear, collaborative approach keeps the work focused from the first conversation to continuous improvement.</p></div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(([number, title, description]) => <div key={number} className="border-t border-white/15 pt-6"><span className="text-sm font-bold text-orange-400">{number}</span><h3 className="mt-7 text-2xl font-extrabold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{description}</p></div>)}
          </div>
        </div>
      </section>

      <section id="contact" className="container-shell py-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-orange-50 px-7 py-12 sm:px-12 sm:py-16">
          <div className="absolute -right-12 -top-24 h-72 w-72 rounded-full border-[45px] border-orange-100"/>
          <div className="relative max-w-2xl">
            <p className="section-kicker">Start a conversation</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-.04em] text-ink sm:text-5xl">Have an idea in mind?</h2>
            <p className="mt-5 max-w-xl leading-7 text-slate-600">Tell us what you are looking to build or improve. Let&apos;s explore how technology can help.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:info@intenext.in" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-brand-dark">Email Intenext <ArrowUpRight size={16}/></a>
              <a href="tel:+917352000666" className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-6 py-3.5 text-sm font-extrabold text-ink transition hover:border-brand">Call +91 73520 00666 <ArrowDownRight size={16}/></a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-10 text-white">
        <div className="container-shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div><p className="text-xl font-black tracking-tight">intenext<span className="text-brand">.</span></p><p className="mt-1 text-xs text-slate-500">Technology & digital solutions</p></div>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Intenext. Website redesign concept.</p>
          <a href="#home" className="text-sm font-bold text-slate-300 transition hover:text-white">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}