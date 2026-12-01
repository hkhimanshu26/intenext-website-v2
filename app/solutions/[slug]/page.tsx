import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";

const serviceDetails = {
  "website-design-development": {
    title: "Website design & development",
    eyebrow: "Digital presence",
    intro: "Create a clear, useful online presence that helps people understand your organisation and find the information they need.",
    overview: "A website is often the first place people encounter an organisation. The right structure, content and responsive experience can make that interaction more useful on every screen.",
    capabilities: ["Business and corporate websites", "Website redesign and content structure", "Responsive layouts for mobile, tablet and desktop", "Clear navigation and enquiry pathways"],
    process: "We start by understanding the audience and purpose of the website, then shape its structure and visual direction before building and reviewing the experience across screen sizes.",
  },
  "custom-software-solutions": {
    title: "Custom software solutions",
    eyebrow: "Business systems",
    intro: "Bring information and everyday processes into software shaped around your organisation's requirements.",
    overview: "When off-the-shelf tools do not match a process, a purpose-built application may provide a more suitable way to manage information, tasks and interactions.",
    capabilities: ["Business applications", "Workflow and process systems", "Data and information management", "Interfaces shaped around user roles and tasks"],
    process: "We map the current process, identify user needs and define the essential workflows. The solution can then be planned, developed and refined against those requirements.",
  },
  "e-governance-solutions": {
    title: "E-governance solutions",
    eyebrow: "Digital public services",
    intro: "Support institutions and public-facing organisations with digital workflows and more accessible service experiences.",
    overview: "Digital systems can help organise information, make processes easier to follow and support communication between departments and the people they serve.",
    capabilities: ["Online service and application workflows", "Departmental information systems", "Workflow and document management", "Education and institutional management concepts"],
    process: "We begin with the service journey and the roles involved. Requirements, information flows and approval steps guide the design of a practical digital workflow.",
  },
  "digital-marketing": {
    title: "Digital marketing",
    eyebrow: "Digital growth",
    intro: "Plan a more consistent digital presence and communicate with audiences through relevant online channels.",
    overview: "Digital marketing brings together discoverability, useful content and campaign communication. A considered plan starts with the organisation's goals and the people it wants to reach.",
    capabilities: ["Search visibility planning", "Content and social communication", "Digital campaign support", "Campaign messaging and landing-page pathways"],
    process: "We clarify the audience, objectives and message first. Those foundations help shape channel choices, content priorities and ways to review campaign activity.",
  },
  "mobile-app-development": {
    title: "Mobile application development",
    eyebrow: "Connected access",
    intro: "Make useful services and information easier to access through mobile experiences designed around real tasks.",
    overview: "A mobile application should solve a defined user need. Clear journeys, accessible interface patterns and a focused feature set help keep the experience useful.",
    capabilities: ["Mobile service experiences", "Task-focused application interfaces", "Information and content access", "User journey and feature planning"],
    process: "We identify the intended users and their most important tasks, then define the application scope and experience before moving into design and development.",
  },
  "ui-ux-design": {
    title: "UI/UX design",
    eyebrow: "User experience",
    intro: "Make digital products easier to understand and navigate with thoughtful interface and experience design.",
    overview: "Good user experience is about more than appearance. It connects user needs, information structure and interaction patterns so people can complete tasks with less friction.",
    capabilities: ["Interface design", "Information architecture", "User journeys and task flows", "Usability-focused design refinement"],
    process: "We examine the users, context and key tasks, organise the information and shape interface concepts that can be reviewed and refined.",
  },
  "sms-ivr-voice-solutions": {
    title: "SMS, IVR & voice solutions",
    eyebrow: "Direct communication",
    intro: "Use messaging and voice channels to share information and support structured communication with audiences.",
    overview: "SMS and interactive voice response can provide additional ways for people to receive updates or interact with an organisation, depending on the use case.",
    capabilities: ["SMS communication services", "Interactive voice response (IVR)", "Voice-based information journeys", "Communication flow planning"],
    process: "We define who needs to receive or provide information, what the interaction should achieve and which communication channel best fits the task.",
  },
  "election-campaign-technology": {
    title: "Election campaign technology",
    eyebrow: "Campaign support",
    intro: "Organise digital communication and outreach workflows for election-related campaign requirements.",
    overview: "Campaign teams may need to coordinate information and communication across multiple channels. Technology can support these activities when the workflow and intended audience are clearly defined.",
    capabilities: ["Digital campaign communication", "Outreach workflow planning", "Online information and content support", "Campaign enquiry pathways"],
    process: "We clarify the campaign's communication needs, intended audiences and operating constraints, then identify appropriate digital tools and workflows.",
  },
  "e-commerce-solutions": {
    title: "E-commerce solutions",
    eyebrow: "Online commerce",
    intro: "Present products online through a storefront experience that helps customers explore an offering and take the next step.",
    overview: "An effective e-commerce experience makes product information, navigation and the buying journey easy to follow across devices.",
    capabilities: ["Online storefront design", "Product and category presentation", "Responsive shopping experiences", "Customer enquiry and purchase pathways"],
    process: "We understand the product range, customer journey and business requirements, then shape the storefront structure and experience around them.",
  },
};

export function generateStaticParams() {
  return Object.keys(serviceDetails).map((slug) => ({ slug }));
}

type ServiceSlug = keyof typeof serviceDetails;
type ServicePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = serviceDetails[slug as ServiceSlug];
  return { title: service ? service.title : "Solution", description: service?.intro };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = serviceDetails[slug as ServiceSlug];
  if (!service) notFound();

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
          <Link href="/solutions" className="mb-9 inline-flex items-center gap-2 text-xs font-bold text-[#77736c] transition hover:text-[#e65324]"><ArrowLeft size={14}/> All solutions</Link>
          <p className="section-kicker">Solutions / {service.eyebrow}</p>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[.98] tracking-[-.075em] sm:text-6xl lg:text-[5.2rem]">{service.title}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#696761]">{service.intro}</p>
          <Link href="/#contact" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#d94b1e]">Discuss your requirement <ArrowUpRight size={16}/></Link>
        </div>
      </section>

      <section className="container-shell grid gap-12 py-20 sm:py-24 lg:grid-cols-[.85fr_1.15fr]">
        <div><p className="section-kicker">The opportunity</p><h2 className="mt-5 text-3xl font-black leading-tight tracking-[-.055em] sm:text-4xl">Start with the need. Shape the right solution.</h2></div>
        <p className="text-base leading-8 text-[#696761] sm:text-lg">{service.overview}</p>
      </section>

      <section className="bg-[#f5f2ec] py-20 sm:py-24">
        <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="section-kicker">What this can include</p><h2 className="mt-5 text-3xl font-black leading-tight tracking-[-.055em] sm:text-4xl">Capabilities shaped around your brief.</h2></div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.capabilities.map((item) => <li key={item} className="flex items-start gap-3 rounded-2xl border border-[#e4dfd5] bg-[#fffefa] p-5 text-sm font-semibold leading-6 text-[#45433e]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#e65324]"/>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="container-shell grid gap-10 py-20 sm:py-24 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className="section-kicker">How we approach it</p><h2 className="mt-5 text-3xl font-black leading-tight tracking-[-.055em] sm:text-4xl">A clear path from brief to build.</h2></div>
        <div><p className="text-base leading-8 text-[#696761]">{service.process}</p><div className="mt-8 flex flex-wrap gap-3 text-xs font-bold text-[#55534f]"><span className="rounded-full border border-[#e5e0d7] px-4 py-3">Understand</span><span className="rounded-full border border-[#e5e0d7] px-4 py-3">Plan</span><span className="rounded-full border border-[#e5e0d7] px-4 py-3">Design & build</span><span className="rounded-full border border-[#e5e0d7] px-4 py-3">Review</span></div></div>
      </section>

      <section className="container-shell pb-24">
        <div className="rounded-[2rem] bg-[#20201f] px-7 py-12 text-white sm:px-12 sm:py-14">
          <p className="section-kicker !text-[#f28a63]">Let's talk</p>
          <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div><h2 className="max-w-2xl text-3xl font-black leading-tight tracking-[-.055em] sm:text-4xl">Have a requirement in this area?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-white/55">Share a little about your goals and the people this solution needs to serve.</p></div>
            <Link href="/#contact" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#f05a28] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#d94b1e]">Contact Intenext <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#171716] py-10 text-white">
        <div className="container-shell flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <Link href="/" className="text-2xl font-black tracking-[-.07em]">intenext<span className="text-[#f05a28]">.</span></Link>
          <div className="flex flex-wrap gap-5 text-xs font-semibold text-white/55"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/solutions">All solutions</Link><a href="mailto:info@intenext.in">info@intenext.in</a></div>
          <span className="text-[11px] text-white/35">© {new Date().getFullYear()} Intenext. Website redesign concept.</span>
        </div>
      </footer>
    </main>
  );
}
