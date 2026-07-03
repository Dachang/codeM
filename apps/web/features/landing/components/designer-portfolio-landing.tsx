import Image from "next/image";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  Medal,
  Sparkles,
} from "lucide-react";

const works = [
  {
    title: "种一盆菜 APP",
    meta: "Product Experience Design / 0 to 1 / 2025.6 - Now",
    tags: ["C-end", "Urban gardening", "iOS launch"],
    description:
      "A balcony planting assistant for first-time urban growers, covering planting plans, growth records, watering reminders, and care guidance.",
    impact:
      "Led the interface design from research through launch, translating interviews with 8 target users into daily tasks, a timeline planting journal, and growth progress systems.",
  },
  {
    title: "Kuaishou Creator Medal Experience",
    meta: "Product Design Internship / 2025.9 - 2026.2",
    tags: ["C-end", "Motion", "UGC templates"],
    description:
      "Improved the creator medal journey by diagnosing weak pre-award attraction, low task conversion, and limited post-award expression.",
    impact:
      "Owned interaction, UI, and motion delivery for the project; the shipped flow lifted weekly active creators, content-open reasons, and daily active creator scale.",
  },
  {
    title: "China Telecom Agent Center",
    meta: "UI Design Internship / 2025.6 - 2025.9",
    tags: ["B-end", "SaaS platform", "AI agent center"],
    description:
      "Participated in the experience redesign of a SaaS intelligent computing platform, focused on reducing scattered operations and making functions easier to find.",
    impact:
      "Contributed to navigation restructuring and interaction improvements that reduced cognitive load and shortened key operating paths.",
  },
];

const timeline = [
  {
    role: "Product Design Intern",
    company: "Kuaishou / Production Social Department",
    time: "2025.9 - 2026.2",
    detail:
      "Data-informed C-end design across creator growth, medal incentives, motion design, and UGC sharing templates.",
  },
  {
    role: "UI Design Intern",
    company: "China Telecom",
    time: "2025.6 - 2025.9",
    detail:
      "B-end SaaS platform work for an AI agent center, spanning research, IA refinement, and page-level interaction optimization.",
  },
  {
    role: "Class League Branch Secretary",
    company: "HUST Digital Media Arts 2201",
    time: "2022.9 - Now",
    detail:
      "Coordinated 89 members across three classes, built five working groups, and helped the team win a top-three university-level activity award.",
  },
];

const skills = [
  "Product strategy",
  "Interaction design",
  "UI systems",
  "Motion design",
  "User research",
  "Competitive analysis",
  "SaaS workflows",
  "Launch QA",
];

const honors = [
  "2024 China Collegiate Computing Design Competition, Central South First Prize",
  "2025 Milan Design Week, National Third Prize",
  "2024 NCDA Digital Art Design Competition, Hubei Third Prize",
  "Excellent Communist Youth League Cadre",
  "Social Welfare Scholarship",
  "CET-4 528 / CET-6",
];

export function DesignerPortfolioLanding() {
  return (
    <main className="min-h-screen bg-[#f6f1e8] text-[#111820]">
      <Hero />
      <SelectedWork />
      <Experience />
      <Profile />
      <Contact />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[88svh] overflow-hidden bg-[#101820] text-white">
      <Image
        src="/images/designer-portfolio-hero.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,24,32,0.74),rgba(16,24,32,0.36)_48%,rgba(16,24,32,0.18))]" />

      <header className="relative z-10 mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-sm font-semibold uppercase tracking-normal text-white/88">
          Yilu Zhang
        </a>
        <nav className="hidden items-center gap-7 text-sm text-white/76 sm:flex">
          <a href="#work" className="transition-colors hover:text-white">
            Work
          </a>
          <a href="#experience" className="transition-colors hover:text-white">
            Experience
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>
      </header>

      <div
        id="top"
        className="relative z-10 mx-auto flex min-h-[calc(88svh-5rem)] max-w-7xl items-center px-5 pb-16 pt-10 sm:px-8 lg:pb-20"
      >
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-normal text-[#f6c75b]">
            <Sparkles className="size-4" />
            UI/UX Designer
          </p>
          <h1 className="font-[family-name:var(--font-serif-zh)] text-6xl leading-none tracking-normal text-white sm:text-7xl lg:text-8xl">
            张怡璐
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            HUST digital media art student designing data-informed consumer
            experiences, SaaS workflows, and shipped mobile products.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#101820] transition-colors hover:bg-white/90"
            >
              View selected work
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href="mailto:1390692885@qq.com"
              className="inline-flex items-center gap-2 rounded-lg border border-white/24 bg-black/18 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/28"
            >
              <Mail className="size-4" />
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionKicker icon={BriefcaseBusiness}>Selected work</SectionKicker>
        <div className="mt-7 grid gap-4 lg:grid-cols-3">
          {works.map((work) => (
            <article
              key={work.title}
              className="rounded-lg border border-[#101820]/12 bg-white/76 p-6 shadow-sm"
            >
              <p className="text-sm font-medium text-[#d95c45]">{work.meta}</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-normal text-[#101820]">
                {work.title}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {work.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#101820]/8 px-2.5 py-1 text-xs font-medium text-[#101820]/72"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-[#101820]/72">
                {work.description}
              </p>
              <p className="mt-4 border-t border-[#101820]/10 pt-4 text-sm leading-7 text-[#101820]">
                {work.impact}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-[#101820] px-5 py-20 text-white sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <SectionKicker icon={GraduationCap} dark>
            Experience
          </SectionKicker>
          <h2 className="mt-7 max-w-xl text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
            Designing from research signal to shipped product detail.
          </h2>
        </div>
        <div className="space-y-4">
          {timeline.map((item) => (
            <article key={`${item.company}-${item.role}`} className="rounded-lg border border-white/14 p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold tracking-normal">{item.role}</h3>
                  <p className="mt-1 text-sm text-[#f6c75b]">{item.company}</p>
                </div>
                <p className="text-sm text-white/58">{item.time}</p>
              </div>
              <p className="mt-4 text-sm leading-7 text-white/70">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div>
          <SectionKicker icon={Medal}>Education and skills</SectionKicker>
          <h2 className="mt-7 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
            HUST digital media art, with a second degree in intellectual property law.
          </h2>
          <p className="mt-6 text-base leading-8 text-[#101820]/68">
            Currently a fourth-year undergraduate at Huazhong University of
            Science and Technology, combining visual design, product thinking,
            legal literacy, and cross-functional project leadership.
          </p>
        </div>
        <div className="grid gap-4">
          <article className="rounded-lg border border-[#101820]/12 bg-white/76 p-6">
            <h3 className="text-lg font-semibold tracking-normal">Core skills</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-md bg-[#74a892]/18 px-3 py-2 text-sm text-[#101820]">
                  {skill}
                </span>
              ))}
            </div>
          </article>
          <article className="rounded-lg border border-[#101820]/12 bg-white/76 p-6">
            <h3 className="text-lg font-semibold tracking-normal">Honors</h3>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[#101820]/72">
              {honors.map((honor) => (
                <li key={honor} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#d95c45]" />
                  <span>{honor}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#e9dfcf] px-5 py-16 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-[#d95c45]">
            Available for product and UI/UX opportunities
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#101820]">
            Let&apos;s build thoughtful digital experiences.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:1390692885@qq.com"
            className="inline-flex items-center gap-2 rounded-lg bg-[#101820] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#101820]/88"
          >
            <Mail className="size-4" />
            1390692885@qq.com
          </a>
          <span className="inline-flex items-center rounded-lg border border-[#101820]/12 bg-white/58 px-5 py-3 text-sm font-semibold text-[#101820]">
            WeChat 13323799682
          </span>
        </div>
      </div>
    </section>
  );
}

function SectionKicker({
  children,
  dark = false,
  icon: Icon,
}: {
  children: React.ReactNode;
  dark?: boolean;
  icon: typeof BriefcaseBusiness;
}) {
  return (
    <p
      className={
        dark
          ? "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-normal text-white/58"
          : "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-normal text-[#d95c45]"
      }
    >
      <Icon className="size-4" />
      {children}
    </p>
  );
}
