import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Blocks,
  Briefcase,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Layers3,
  Mail,
  Sparkles,
  Star,
} from 'lucide-react'

const metrics = [
  { value: '3+', label: 'Years shipping product' },
  { value: '24', label: 'Launches across SaaS and e-commerce' },
  { value: '99%', label: 'Accessibility score target' },
]

const capabilities = [
  {
    title: 'Frontend systems',
    description:
      'Design systems, component architecture, motion, responsive UI engineering, and accessibility at scale.',
    icon: Layers3,
  },
  {
    title: 'Full-stack delivery',
    description:
      'React, TypeScript, Node.js, API design, observability, and pragmatic product iteration.',
    icon: Code2,
  },
  {
    title: 'Creative engineering',
    description:
      '3D interactions, micro-animations, immersive storytelling, and high-performance interfaces.',
    icon: Sparkles,
  },
]

const projects = [
  {
    title: 'Pulse Commerce',
    summary:
      'Rebuilt a fragmented storefront into a modular React platform with tailored merchandising flows.',
    impact: 'Conversion +31%',
    stack: 'React, TypeScript, GraphQL, Framer Motion',
  },
  {
    title: 'Atlas Cloud Console',
    summary:
      'Designed and shipped a data-heavy operations dashboard for enterprise teams managing distributed systems.',
    impact: 'Task time -42%',
    stack: 'React, Node.js, Design Tokens, Charts',
  },
  {
    title: 'Nova Studio',
    summary:
      'Produced a portfolio-grade interactive brand experience with cinematic transitions and spatial storytelling.',
    impact: 'Engagement +58%',
    stack: 'Vite, Spline, WebGL, CMS integration',
  },
]

const timeline = [
  {
    period: '2023 - Present',
    role: 'Senior Product Engineer',
    company: 'Independent / Contract',
    details:
      'Leading product builds from concept to production for startups that need differentiated interfaces, robust architecture, and fast iteration.',
  },
  {
    period: '2020 - 2023',
    role: 'Frontend Lead',
    company: 'Orbit Labs',
    details:
      'Owned the design system, platform migration, and performance roadmap across multiple customer-facing applications.',
  },
  {
    period: '2017 - 2020',
    role: 'Software Engineer',
    company: 'Northwave Digital',
    details:
      'Built React applications, collaborated with product design, and established frontend testing and release practices.',
  },
]

const toolbelt = [
  'React',
  'TypeScript',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
  'shadcn/ui ecosystem',
  'Framer Motion',
  'Spline',
  'PostgreSQL',
  'Figma',
  'GitHub Actions',
  'Vercel',
]

function App() {
  return (
    <main className="relative overflow-hidden bg-[#050816] text-slate-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(46,212,191,0.14),_transparent_28%),radial-gradient(circle_at_85%_12%,_rgba(244,114,182,0.14),_transparent_22%),linear-gradient(180deg,_#09101f_0%,_#050816_45%,_#02040b_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:7rem_100%] opacity-20" />

      <section className="min-h-screen pb-16 pt-0 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(6,8,18,0.96),rgba(4,6,15,0.98))]"
        >
          <div className="absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(circle_at_50%_100%,rgba(255,78,205,0.3),transparent_50%),radial-gradient(circle_at_25%_100%,rgba(151,71,255,0.28),transparent_40%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-white/10" />
          <div className="absolute left-0 top-20 h-px w-full bg-white/6" />
          <div className="absolute inset-y-0 left-[34%] hidden w-px bg-white/6 lg:block" />
          <div className="absolute inset-y-0 right-[22%] hidden w-px bg-white/6 lg:block" />

          <div className="relative flex items-center justify-between gap-6 px-6 py-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-400 shadow-[0_0_18px_rgba(167,139,250,0.9)]" />
              <p className="font-mono text-xs uppercase tracking-[0.55em] text-white/85">
                Your Name
              </p>
            </div>

            <nav className="hidden items-center gap-8 text-[11px] uppercase tracking-[0.32em] text-white/70 md:flex">
              <a href="#about" className="transition hover:text-white">
                About
              </a>
              <a href="#work" className="transition hover:text-white">
                Portfolio
              </a>
              <a href="#experience" className="transition hover:text-white">
                Experience
              </a>
              <a href="#contact" className="transition hover:text-white">
                Contact
              </a>
            </nav>

            <a
              href="mailto:hello@yourdomain.dev"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/80 transition hover:bg-white/10"
            >
              <Mail className="h-3.5 w-3.5" />
              Connect
            </a>
          </div>

          <div className="relative min-h-[760px] lg:min-h-[680px]">
            <iframe
              src="https://my.spline.design/cybermannequin-y98ZFNF0OwsKbpTGjpVocgPL/"
              title="Cyber mannequin 3D model"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allow="fullscreen"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-[#050816] via-[#050816]/45 to-transparent" />
            <div className="pointer-events-none absolute inset-x-[14%] bottom-[10%] z-10 h-40 rounded-full bg-[radial-gradient(circle,rgba(255,69,180,0.24),rgba(135,76,255,0.16),transparent_72%)] blur-2xl" />

            <div className="pointer-events-none relative z-20 grid min-h-[760px] gap-8 px-6 pb-10 pt-12 sm:px-8 lg:min-h-[680px] lg:grid-cols-[1fr_1fr] lg:gap-6 lg:px-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="pointer-events-none flex max-w-[28rem] flex-col justify-between self-start p-6 lg:mt-2 lg:min-h-[520px]"
              >
                <div>
                  <div className="inline-flex items-center gap-2 bg-violet-300/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.35em] text-slate-950 shadow-[0_10px_30px_rgba(196,181,253,0.3)]">
                    <Star className="h-3.5 w-3.5" />
                    Product engineer available
                  </div>
                  <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.45em] text-white/55">
                    Developer and creative technologist
                  </p>
                  <h1 className="mt-6 font-['Space_Grotesk'] text-5xl font-semibold uppercase leading-[0.88] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
                    Zembi
                    {/* <span className="block">Mindset</span> */}
                  </h1>
                  <p className="mt-8 max-w-xs text-sm leading-7 text-white/72 sm:text-base">
                    I build dark, high-clarity digital experiences for founders and teams who want products to feel memorable, fast, and intentional.
                  </p>
                </div>

                <div className="flex items-end gap-4 pt-8">
                  <a
                    href="#work"
                    className="group flex h-28 w-28 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-white/70 hover:bg-white/10 sm:h-36 sm:w-36"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="text-center font-mono text-[10px] uppercase tracking-[0.35em] text-white/90">
                        Show Work
                      </span>
                    </div>
                  </a>
                  <div className="pb-4 text-[11px] uppercase tracking-[0.32em] text-white/45">
                    Scroll and explore
                  </div>
                </div>
              </motion.div>

              <motion.aside
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="pointer-events-none flex max-w-[24rem] flex-col justify-between justify-self-start p-6 lg:mt-10 lg:justify-self-end"
              >
                <div className="space-y-8">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-white/45">
                      Current role
                    </p>
                    <h2 className="mt-4 max-w-[14rem] font-['Space_Grotesk'] text-2xl leading-[1.2] text-white sm:text-3xl">
                      Web Developer With Creative Mindset.
                    </h2>
                  </div>

                  <div className="max-w-[15rem] border-l border-white/20 pl-5 text-sm leading-7 text-white/70">
                    I turn product direction into clear, immersive interfaces across portfolio sites, SaaS surfaces, and interactive launches.
                  </div>

                  <div className="flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.28em] text-white/65">
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>Motion</span>
                    <span>Spline</span>
                  </div>
                </div>

                <div className="grid gap-4 pt-10 sm:grid-cols-3 lg:grid-cols-1">
                  {metrics.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <p className="font-['Space_Grotesk'] text-3xl font-semibold text-white">
                        {item.value}
                      </p>
                      <p className="max-w-[12rem] text-sm leading-6 text-white/55">{item.label}</p>
                    </div>
                  ))}
                </div>
              </motion.aside>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-6 border-t border-white/8 px-6 py-5 sm:px-8 lg:px-10">
            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Book a call
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-[0.3em] text-white/35">
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-3.5 w-3.5" />
                Remote worldwide
              </span>
              <span className="inline-flex items-center gap-2">
                <GitBranch className="h-3.5 w-3.5" />
                React, motion, systems
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe className="h-3.5 w-3.5" />
                Available for 2026 work
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="about" className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(7,11,24,0.72),rgba(5,8,22,0.9))]">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-5 lg:pr-8">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">About</p>
              <h3 className="font-['Space_Grotesk'] text-4xl font-semibold leading-tight text-white">
                I build portfolios, product surfaces, and web experiences that feel deliberate from first impression to final interaction.
              </h3>
            </div>

            <div className="grid border border-white/10 sm:grid-cols-3">
              {capabilities.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="border-b border-white/10 p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
                >
                  <Icon className="h-6 w-6 text-teal-300" />
                  <h4 className="mt-5 font-['Space_Grotesk'] text-xl font-semibold text-white">
                    {title}
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Selected work</p>
              <h3 className="mt-3 font-['Space_Grotesk'] text-4xl font-semibold text-white">
                Projects with measurable product outcomes.
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-300">
              Equal attention goes into structure, storytelling, responsiveness, and the decisions that make a product feel distinct rather than generic.
            </p>
          </div>

          <div className="mt-10 border border-white/10">
            <div className="grid lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.title}
                  className="group border-b border-white/10 p-6 transition last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0 hover:bg-white/[0.03]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-['Space_Grotesk'] text-2xl font-semibold text-white">
                      {project.title}
                    </p>
                    <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-teal-300" />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{project.summary}</p>
                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <span className="bg-teal-300/10 px-3 py-1 text-sm text-teal-100">
                      {project.impact}
                    </span>
                    <span className="text-right text-xs uppercase tracking-[0.22em] text-slate-500">
                      {project.stack}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(6,9,21,0.8),rgba(5,8,22,0.9))]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
          <div className="border border-white/10 p-8">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Experience</p>
            <div className="mt-8 space-y-6">
              {timeline.map((entry) => (
                <div key={entry.period} className="border-l border-white/10 pl-5">
                  <p className="font-mono text-xs uppercase tracking-[0.28em] text-teal-200/80">
                    {entry.period}
                  </p>
                  <h4 className="mt-3 font-['Space_Grotesk'] text-2xl font-semibold text-white">
                    {entry.role}
                  </h4>
                  <p className="mt-1 text-sm uppercase tracking-[0.18em] text-slate-500">
                    {entry.company}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{entry.details}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="border border-white/10 p-8">
              <div className="flex items-center gap-3">
                <Cpu className="h-5 w-5 text-teal-300" />
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Toolbelt</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {toolbelt.map((tool) => (
                  <span
                    key={tool}
                    className="border border-white/10 bg-[#0b1224]/70 px-4 py-2 text-sm text-slate-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-white/10 bg-[linear-gradient(135deg,rgba(45,212,191,0.16),rgba(15,23,42,0.3),rgba(244,114,182,0.14))] p-8">
              <div className="flex items-center gap-3">
                <Blocks className="h-5 w-5 text-white" />
                <p className="text-sm uppercase tracking-[0.35em] text-slate-200">Approach</p>
              </div>
              <p className="mt-5 text-lg leading-8 text-white">
                I work best where design ambition meets product pressure. The process is collaborative, direct, and biased toward shipping something that looks exceptional and performs cleanly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
          <div className="border border-white/10 p-8 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Contact</p>
                <h3 className="mt-3 font-['Space_Grotesk'] text-4xl font-semibold text-white">
                  Need a developer who can shape both the system and the surface?
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  I help teams launch marketing sites, polished product experiences, internal tools, and interactive portfolio work with a high standard for craft.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:hello@yourdomain.dev"
                  className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  creatormindsetmm@gmail.com
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <GitBranch className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
