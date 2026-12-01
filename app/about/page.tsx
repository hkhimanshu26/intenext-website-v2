import Link from "next/link";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Compass, Eye, Flag, Lightbulb,
  MapPin, ShieldCheck, Sparkles, Users, Workflow
} from "lucide-react";

const values = [
  { icon: Users, title: "People first", text: "Start with the people who use, deliver and depend on the solution." },
  { icon: Lightbulb, title: "Practical innovation", text: "Use technology thoughtfully to solve real needs, not add complexity." },
  { icon: ShieldCheck, title: "Trust and responsibility", text: "Build relationships through clarity, care and accountable work." },
  { icon: Workflow, title: "Continuous improvement", text: "Keep solutions useful as organisations, expectations and technology evolve." },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#fffefa] text-[#191919]">
      <div className="bg-[#171717] text-white">
        <div className="container-shell flex min-h-9 items-center justify-between gap-4 text-[11px] font-medium tracking-wide text-white/70">
          <span>Technology, thoughtfully put to work.</span>
          <a href="mailto:info@intenext.in" className="hidden transition hover:text-white sm:block">info@intenext.in ↗</a>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-black/[.06] bg-[#fffefa]/90 backdrop-blur-xl">
        <nav className="container-shell flex h-[76px] items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Intenext home">
            <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-[#f05a28] text-xl font-black text-white">i</span>
            <span className="text-[1.4rem] font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></span>
          </Link>
          <div className="hidden items-center gap-8 text-[13px] font-semibold text-[#55534f] lg:flex">
            <Link href="/about" className="text-[#e65324]">About</Link>
            <Link href="/#services" className="transition hover:text-[#f05a28]">Solutions</Link>
            <Link href="/#approach" className="transition hover:text-[#f05a28]">Our approach</Link>
            <Link href="/#contact" className="transition hover:text-[#f05a28]">Contact</Link>
          </div>
          <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#f05a28]">Start a project <ArrowUpRight size={15}/></Link>
        </nav>
      </header>

      <section className="hero-grid relative isolate">
        <div className="container-shell grid min-h-[470px] items-center gap-12 py-20 lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative z-10">
            <Link href="/" className="mb-9 inline-flex items-center gap-2 text-xs font-bold text-[#77736c] transition hover:text-[#e65324]"><ArrowLeft size={14}/> Back to home</Link>
            <p className="section-kicker">About Intenext</p>
            <h1 className="mt-6 max-w-3xl text-5xl font-black leading-[.98] tracking-[-.075em] sm:text-6xl lg:text-[5rem]">Technology with purpose. <span className="font-serif font-medium italic text-[#f05a28]">Progress</span> with people.</h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-[#696761] sm:text-lg">Intenext Solutions is a technology and digital services company founded in Patna in 2013. Its work spans software, digital experiences and technology-led services for businesses, institutions and public organisations.</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-[#f9dfd3] blur-3xl"/>
            <div className="relative overflow-hidden rounded-[2rem] bg-[#20201f] p-8 text-white sm:p-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-5"><span className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#f28a63]">Our starting point</span><MapPin size={17} className="text-[#f28a63]"/></div>
              <p className="mt-9 text-5xl font-black tracking-[-.07em]">2013</p>
              <p className="mt-2 text-sm font-semibold text-white/65">Founded in Patna, Bihar</p>
              <div className="my-8 h-px bg-white/10"/>
              <p className="max-w-sm text-2xl font-bold leading-snug tracking-[-.04em]">Building digital capabilities from Bihar, for a connected world.</p>
              <p className="mt-5 text-xs leading-6 text-white/45">A company story rooted in the belief that meaningful technology and opportunity can grow from anywhere.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f2ec] py-20 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="section-kicker">01 / Who we are</p><h2 className="mt-5 text-4xl font-black leading-[1.08] tracking-[-.06em] sm:text-5xl">A technology partner shaped around real needs.</h2></div>
          <div className="space-y-5 pt-1 text-base leading-8 text-[#66635d] sm:text-lg"><p>Intenext began with a simple ambition: build useful technology solutions from Bihar and make them accessible to organisations that want to work smarter.</p><p>Today, the company presents a broad range of capabilities across website design and development, custom software, digital marketing, UI/UX, mobile applications, voice solutions and e-governance.</p><p>Rather than treating technology as an end in itself, the focus is on understanding the challenge, choosing an appropriate approach and creating digital tools that support the people and processes behind it.</p></div>
        </div>
      </section>

      <section className="container-shell py-20 sm:py-24">
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-[1.8rem] border border-[#eae7e0] bg-white p-8 sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff1eb] text-[#e65324]"><Eye size={22}/></span>
            <p className="section-kicker mt-8">Our vision</p>
            <h2 className="mt-4 text-3xl font-black tracking-[-.055em]">Make meaningful digital progress more accessible.</h2>
            <p className="mt-5 text-sm leading-7 text-[#77736c]">To contribute to India's digital transformation through accessible, sustainable technology that creates value for businesses, governments and communities.</p>
          </article>
          <article className="rounded-[1.8rem] bg-[#20201f] p-8 text-white sm:p-10">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[#f28a63]"><Flag size={22}/></span>
            <p className="mt-8 text-[10px] font-extrabold uppercase tracking-[.19em] text-[#f28a63]">Our mission</p>
            <h2 className="mt-4 text-3xl font-black tracking-[-.055em]">Turn technology into practical possibilities.</h2>
            <p className="mt-5 text-sm leading-7 text-white/55">Deliver intelligent, reliable and accessible digital solutions that help organisations simplify processes, improve efficiency and create opportunities for sustainable growth.</p>
          </article>
        </div>
      </section>

      <section className="bg-[#f5f2ec] py-20 sm:py-24">
        <div className="container-shell">
          <div className="max-w-2xl"><p className="section-kicker">02 / What guides us</p><h2 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.06em] sm:text-5xl">Principles behind the work.</h2><p className="mt-5 text-sm leading-7 text-[#77736c]">The way a solution is built matters as much as what it does. These principles shape the experience we aim to create.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map(({icon: Icon, title, text}, index) => <article key={title} className="rounded-[1.5rem] border border-[#e4dfd5] bg-[#fffefa] p-6"><span className="flex items-center justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff1eb] text-[#e65324]"><Icon size={20}/></span><span className="text-xs font-extrabold text-[#c5c0b7]">0{index+1}</span></span><h3 className="mt-7 text-lg font-extrabold tracking-[-.03em]">{title}</h3><p className="mt-3 text-sm leading-6 text-[#77736c]">{text}</p></article>)}</div>
        </div>
      </section>

      <section className="container-shell py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div><p className="section-kicker">03 / Founder</p><h2 className="mt-5 text-4xl font-black leading-[1.06] tracking-[-.06em] sm:text-5xl">A belief that started in Bihar.</h2><p className="mt-5 text-sm leading-7 text-[#77736c]">The company's public story begins with its founder's decision to build a technology business from Patna rather than limiting opportunity to larger metropolitan centres.</p></div>
          <article className="relative overflow-hidden rounded-[1.8rem] bg-[#20201f] p-8 text-white sm:p-10">
            <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[34px] border-white/[.045]"/>
            <div className="relative">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#f05a28] text-2xl font-black">AD</div>
              <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#f28a63]">Founder & Visionary</p>
              <h3 className="mt-2 text-3xl font-black tracking-[-.05em]">Abhinav Das</h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/60">Abhinav Das founded Intenext Solutions in 2013 with an ambition to build meaningful technology solutions from Patna. The founder's published story highlights a focus on practical digital services and expanding access to technology beyond major metropolitan hubs.</p>
              <a href="https://intenext.in/founder/" target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#f28a63] transition hover:gap-3">Read the founder's published story <ArrowUpRight size={15}/></a>
            </div>
          </article>
        </div>
      </section>

      <section className="container-shell pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#fff0e9] px-7 py-14 sm:px-14 sm:py-16">
          <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border-[48px] border-[#f9dfd3]"/>
          <div className="relative z-10 max-w-2xl"><p className="section-kicker">The next chapter</p><h2 className="mt-5 text-4xl font-black leading-[1.04] tracking-[-.06em] sm:text-5xl">Let's make technology work better.</h2><p className="mt-5 text-sm leading-7 text-[#6d625c]">Have a business challenge, an idea or a digital transformation requirement? Start a conversation with the Intenext team.</p><Link href="/#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#d94b1e]">Talk to Intenext <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      <footer className="bg-[#171716] py-10 text-white">
        <div className="container-shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><Link href="/" className="text-2xl font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></Link><div className="flex flex-wrap gap-5 text-xs font-semibold text-white/55"><Link href="/">Home</Link><Link href="/#services">Solutions</Link><Link href="/#contact">Contact</Link><a href="mailto:info@intenext.in">info@intenext.in</a></div><span className="text-[11px] text-white/35">© {new Date().getFullYear()} Intenext. Website redesign concept.</span></div>
      </footer>
    </main>
  );
}
