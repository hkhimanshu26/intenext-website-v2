import Link from "next/link";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Building2, Code2, Megaphone,
  MonitorSmartphone, Network, Palette, PhoneCall, ShoppingBag, Workflow
} from "lucide-react";

const solutions = [
  {
    number: "01",
    icon: Code2,
    title: "Website design & development",
    category: "Digital presence",
    description: "Responsive websites designed to introduce your organisation, communicate clearly and make it easier for people to take the next step.",
    capabilities: ["Business and corporate websites", "Website redesign", "Responsive development"],
  },
  {
    number: "02",
    icon: Workflow,
    title: "Custom software solutions",
    category: "Business systems",
    description: "Software shaped around the way an organisation works, helping bring information, processes and teams into a more connected flow.",
    capabilities: ["Business applications", "Workflow systems", "Process digitisation"],
  },
  {
    number: "03",
    icon: Building2,
    title: "E-governance solutions",
    category: "Digital public services",
    description: "Digital platforms and workflow capabilities for institutions and public-facing organisations working to make services more accessible.",
    capabilities: ["Online service workflows", "Departmental systems", "Information and process management"],
  },
  {
    number: "04",
    icon: Megaphone,
    title: "Digital marketing",
    category: "Digital growth",
    description: "Digital communication and campaign support to help organisations improve their online visibility and reach relevant audiences.",
    capabilities: ["Search and online visibility", "Content and campaigns", "Digital communication"],
  },
  {
    number: "05",
    icon: MonitorSmartphone,
    title: "Mobile application development",
    category: "Connected access",
    description: "Mobile experiences that help people access information, interact with services and complete useful tasks from their devices.",
    capabilities: ["Mobile app experiences", "Service access", "User-focused interfaces"],
  },
  {
    number: "06",
    icon: Palette,
    title: "UI/UX design",
    category: "User experience",
    description: "Clear, considered interfaces that make digital products easier to understand, navigate and use.",
    capabilities: ["Interface design", "User journeys", "Experience improvement"],
  },
  {
    number: "07",
    icon: PhoneCall,
    title: "SMS, IVR & voice solutions",
    category: "Direct communication",
    description: "Communication tools that support information sharing and interaction through messaging and voice channels.",
    capabilities: ["SMS services", "IVR solutions", "Voice-based communication"],
  },
  {
    number: "08",
    icon: Network,
    title: "Election campaign technology",
    category: "Campaign support",
    description: "Technology-led communication and digital support for election-related campaigns and outreach activities.",
    capabilities: ["Digital campaign support", "Communication workflows", "Online outreach"],
  },
  {
    number: "09",
    icon: ShoppingBag,
    title: "E-commerce solutions",
    category: "Online commerce",
    description: "Digital storefront experiences that help businesses present products and make their offerings accessible online.",
    capabilities: ["Online storefronts", "Product presentation", "E-commerce experiences"],
  },
];

export default function SolutionsPage() {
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
            <Link href="/about" className="transition hover:text-[#f05a28]">About</Link>
            <Link href="/solutions" className="text-[#e65324]">Solutions</Link>
            <Link href="/#approach" className="transition hover:text-[#f05a28]">Our approach</Link>
            <Link href="/#contact" className="transition hover:text-[#f05a28]">Contact</Link>
          </div>
          <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#191919] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#f05a28]">Start a project <ArrowUpRight size={15}/></Link>
        </nav>
      </header>

      <section className="hero-grid relative isolate">
        <div className="container-shell py-20 sm:py-28">
          <Link href="/" className="mb-9 inline-flex items-center gap-2 text-xs font-bold text-[#77736c] transition hover:text-[#e65324]"><ArrowLeft size={14}/> Back to home</Link>
          <p className="section-kicker">Solutions / What we do</p>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <h1 className="max-w-4xl text-5xl font-black leading-[.98] tracking-[-.075em] sm:text-6xl lg:text-[5.2rem]">Technology for the work <span className="font-serif font-medium italic text-[#f05a28]">that matters.</span></h1>
            <p className="max-w-xl text-base leading-8 text-[#696761] sm:text-lg">From websites and software to digital communication and e-governance, explore the capabilities Intenext presents across its technology and digital services.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#service-list" className="inline-flex items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#d94b1e]">Explore capabilities <ArrowUpRight size={16}/></a>
            <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full border border-[#dedbd4] px-6 py-4 text-sm font-bold text-[#252525] transition hover:border-[#191919]">Discuss a requirement <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section id="service-list" className="container-shell py-20 sm:py-28">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="section-kicker">Our capabilities</p><h2 className="mt-5 max-w-2xl text-4xl font-black leading-[1.06] tracking-[-.06em] sm:text-5xl">A connected set of digital services.</h2></div>
          <p className="max-w-sm text-sm leading-7 text-[#77736c]">Every requirement is different. We begin by understanding the context, users and outcomes before shaping an appropriate approach.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map(({number, icon: Icon, title, category, description, capabilities}) => (
            <article key={number} className="group flex min-h-[350px] flex-col rounded-[1.6rem] border border-[#eae7e0] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f0b59e] hover:shadow-[0_22px_55px_-35px_rgba(36,25,18,.28)]">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff1eb] text-[#e65324] transition group-hover:bg-[#f05a28] group-hover:text-white"><Icon size={22}/></span>
                <span className="text-xs font-bold tracking-widest text-[#c5c0b7]">{number}</span>
              </div>
              <p className="mt-7 text-[10px] font-extrabold uppercase tracking-[.17em] text-[#d45a34]">{category}</p>
              <h3 className="mt-2 text-xl font-extrabold tracking-[-.035em] text-[#20201f]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#77736c]">{description}</p>
              <ul className="mt-5 space-y-2 border-t border-[#efede8] pt-5">
                {capabilities.map((item) => <li key={item} className="flex items-start gap-2 text-xs font-semibold text-[#55534f]"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f05a28]"/>{item}</li>)}
              </ul>
              <Link href="/solutions/website-design-development" className="mt-auto inline-flex items-center gap-2 pt-7 text-xs font-extrabold text-[#292825] transition group-hover:text-[#e65324]">Explore service <ArrowUpRight size={14}/></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#20201f] py-20 text-white sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div><p className="section-kicker !text-[#f28a63]">A thoughtful starting point</p><h2 className="mt-5 max-w-xl text-4xl font-black leading-[1.06] tracking-[-.06em] sm:text-5xl">Not sure which solution fits?</h2></div>
          <div><p className="max-w-xl text-sm leading-7 text-white/55">Share the challenge you are trying to solve. A conversation can help clarify the users, requirements and the right next step before deciding on a technology or service.</p><Link href="/#contact" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#d94b1e]">Talk to Intenext <ArrowUpRight size={16}/></Link></div>
        </div>
      </section>

      <footer className="bg-[#171716] py-10 text-white">
        <div className="container-shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <Link href="/" className="text-2xl font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></Link>
          <div className="flex flex-wrap gap-5 text-xs font-semibold text-white/55"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/#contact">Contact</Link><a href="mailto:info@intenext.in">info@intenext.in</a></div>
          <span className="text-[11px] text-white/35">© {new Date().getFullYear()} Intenext. Website redesign concept.</span>
        </div>
      </footer>
    </main>
  );
}
