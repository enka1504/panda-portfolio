import Link from "next/link";
import { GalaxyBackground } from "@/components/GalaxyBackground";
import { HeroProjectCarousel } from "@/components/HeroProjectCarousel";
import { ContactForm } from "@/components/ContactForm";
import { HashLink } from "@/components/HashLink";
import { Mail, Phone, Pin, Spark, Github, Linkedin } from "@/components/icons";
import {
  education,
  expertiseCards,
  focusAreas,
  heroMetrics,
  profile,
  projects,
  skills,
  timeline,
} from "@/components/portfolio-data";
import { CTAButton, GlassCard, Pill, SectionHeading } from "@/components/ui";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      <GalaxyBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-20 md:px-10 lg:px-12">
        <header className="fixed top-0 left-0 right-0 z-40 mb-10 rounded-full border border-white/8 bg-black/45 px-5 py-4 backdrop-blur-md mx-auto max-w-7xl md:px-10 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <HashLink href="#" className="flex items-center gap-3 text-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-300/60 bg-cyan-400/8 text-sm font-semibold text-cyan-200 shadow-[0_0_28px_rgba(34,211,238,0.18)]">
                {profile.initials}
              </span>
              <span className="text-sm font-semibold tracking-[0.28em] text-cyan-200/90">
                RYAN
              </span>
            </HashLink>

            <nav className="hidden items-center gap-8 text-sm text-white/60 md:flex">
              <HashLink href="#about" className="hover:text-cyan-200">
                About
              </HashLink>
              <HashLink href="#projects" className="hover:text-cyan-200">
                Projects
              </HashLink>
              <HashLink href="#timeline" className="hover:text-cyan-200">
                Experience
              </HashLink>
              <HashLink href="#focus" className="hover:text-cyan-200">
                Skills
              </HashLink>
              <HashLink href="#contact" className="hover:text-cyan-200">
                Contact
              </HashLink>
            </nav>
          </div>
        </header>

        <section
          id="top"
          className="grid min-h-[calc(100vh-8rem)] items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100/90">
              <Spark className="h-4 w-4" />
              Available for senior engineering, AI platform, and full-stack
              roles
            </div>

            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.34em] text-white/40">
                Senior Software Engineer
              </p>
              <h1 className="max-w-5xl text-5xl font-semibold tracking-tight text-white md:text-7xl xl:text-[5.5rem] xl:leading-[1.02]">
                Ryan Joseph Smith
                <span className="block bg-[linear-gradient(135deg,#67e8f9,#60a5fa,#818cf8)] bg-clip-text text-transparent">
                  building alive, intelligent products.
                </span>
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-white/65 md:text-xl">
                {profile.role}
              </p>
              <p className="max-w-3xl text-base leading-8 text-white/48 md:text-lg">
                {profile.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <CTAButton href="https://drive.google.com/file/d/13GU2MxxLxtIw-L5R-5eUrolDXaJmjhJz/view?usp=sharing">
                View My Resume
              </CTAButton>
              <CTAButton href="#contact" secondary>
                Get in Touch
              </CTAButton>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {heroMetrics.map((metric) => (
                <GlassCard
                  key={metric.label}
                  className="p-5 transition duration-300 hover:-translate-y-1"
                >
                  <p className="text-3xl font-semibold text-white">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm text-white/55">{metric.label}</p>
                </GlassCard>
              ))}
            </div>
          </div>

          <GlassCard className="relative overflow-hidden p-5 lg:p-6 min-h-[38rem] lg:min-h-[42rem]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_34%),radial-gradient(circle_at_bottom,rgba(99,102,241,0.12),transparent_32%)]" />
            <div className="relative space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-cyan-300/25 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.45),rgba(37,99,235,0.22),rgba(1,3,12,0.5))] px-5 py-5 text-2xl font-semibold text-cyan-100 shadow-[0_0_40px_rgba(34,211,238,0.18)]">
                  {profile.initials}
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    {profile.name}
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-cyan-200/90">
                    {profile.summary}
                  </p>
                </div>
              </div>

              <HeroProjectCarousel projects={projects} />

              <div className="flex items-center justify-center gap-4 rounded-[1.75rem]">
                {/* Location */}
                <a
                  href="https://www.google.com/maps?q=Philadelphia,+Pennsylvania,+USA"
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/20"
                >
                  <Pin className="h-5 w-5 text-white/70 group-hover:text-white/90" />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/20"
                >
                  <Mail className="h-5 w-5 text-white/70 group-hover:text-white/90" />
                </a>

                {/* Phone */}
                <a
                  href={`tel:${profile.phone}`}
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/20"
                >
                  <Phone className="h-5 w-5 text-white/70 group-hover:text-white/90" />
                </a>

                {/* GitHub */}
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/20"
                >
                  <Github className="h-5 w-5 text-white/70 group-hover:text-white/90" />
                </a>

                {/* LinkedIn */}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/20"
                >
                  <Linkedin className="h-5 w-5 text-white/70 group-hover:text-white/90" />
                </a>
              </div>
            </div>
          </GlassCard>
        </section>

        <section id="about" className="space-y-10 py-16">
          <SectionHeading
            eyebrow="About"
            title="Building AI-powered systems that scale in production."
            text="I design and deliver production-grade AI systems combining LLMs, real-time pipelines, and scalable backend infrastructure into reliable, high-performance platforms."
          />

          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <GlassCard className="p-7 md:p-8">
              <div className="space-y-6 text-lg leading-9 text-white/72">
                <p>
                  I design and ship production-grade systems that combine AI,
                  backend infrastructure, and user-facing applications into
                  scalable, reliable platforms.
                </p>
                <p>
                  My focus is on LLM-powered architectures including RAG
                  pipelines, real-time data systems, and distributed
                  microservices built for low latency and high reliability.
                </p>
                <p>
                  I’ve delivered AI platforms that automate workflows, improve
                  performance, and turn complex data into intelligent, usable
                  products.
                </p>
                <p>
                  I care about building systems that are not just functional,
                  but fast, resilient, and intuitive to use.
                </p>
              </div>
            </GlassCard>

            <div className="grid gap-6">
              {expertiseCards.map((card) => (
                <GlassCard
                  key={card.title}
                  className="p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/20"
                >
                  <h3 className="text-xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/62">
                    {card.text}
                  </p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-10 py-16">
          <SectionHeading
            eyebrow="Projects"
            title="Fast project cards with real actions."
            text="Every card opens a case-study page, and every project now includes a related external reference link plus an original visual created specifically for this portfolio."
          />

          <div className="grid gap-6 xl:grid-cols-2">
            {projects.map((project) => (
              <GlassCard
                key={project.slug}
                className="group overflow-hidden p-0 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/22"
              >
                <div className="relative min-h-[28rem] overflow-hidden">
                  <div
                    className="absolute inset-0 scale-100 bg-cover bg-center transition duration-500 group-hover:scale-[1.03]"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(1,3,12,0.1), rgba(1,3,12,0.84)), url(${project.image})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_15%,rgba(1,3,12,0.86)_80%)]" />

                  <div className="relative flex h-full flex-col justify-end p-7">
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs text-white/72"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/85">
                          {project.company}
                        </p>
                        <h3 className="mt-2 text-3xl font-semibold text-white">
                          {project.title}
                        </h3>
                      </div>
                      <p className="max-w-2xl text-sm leading-7 text-white/70">
                        {project.description}
                      </p>
                      <div className="grid gap-2 text-sm text-white/75 md:grid-cols-3">
                        {project.outcomes.map((outcome) => (
                          <div
                            key={outcome}
                            className="rounded-2xl border border-white/8 bg-black/22 px-4 py-3"
                          >
                            {outcome}
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-3 pt-2">
                        <a
                          href={project.referenceHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[linear-gradient(135deg,rgba(34,211,238,0.9),rgba(59,130,246,0.95))] px-5 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                        >
                          {project.referenceLabel}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="timeline" className="space-y-10 py-16">
          <SectionHeading
            eyebrow="Timeline"
            title="Professional timeline"
            text="A progression of building and scaling production systems from full-stack applications to AI-driven platforms, real-time data pipelines, and distributed architectures."
          />

          <div className="relative mx-auto mt-6 grid gap-8 lg:gap-10">
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-[linear-gradient(180deg,rgba(34,211,238,0),rgba(34,211,238,0.75),rgba(96,165,250,0.18),rgba(34,211,238,0))] lg:block" />
            {timeline.map((item, index) => (
              <div
                key={`${item.company}-${item.period}`}
                className={`relative grid items-start lg:grid-cols-2 ${index % 2 === 0 ? "" : "lg:[&>div:first-child]:order-2"}`}
              >
                <div
                  className={`hidden lg:flex ${index % 2 === 0 ? "justify-end pr-12" : "justify-start pl-12"}`}
                >
                  <div className="timeline-dot mt-10" />
                </div>
                <GlassCard
                  className={`p-7 md:p-8 ${index % 2 === 0 ? "lg:mr-10" : "lg:ml-10"}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/80">
                        {item.company}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">
                        {item.role}
                      </h3>
                    </div>
                    <span className="text-sm text-white/45">{item.period}</span>
                  </div>
                  <ul className="mt-6 grid gap-3 text-sm leading-7 text-white/68">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-3 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            ))}
          </div>
        </section>

        <section
          id="focus"
          className="grid gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]"
        >
          <div className="space-y-10">
            <SectionHeading
              eyebrow="Focus"
              title="What I keep exploring in production."
              text="Not academic research papers, but active technical focus areas that keep showing up in architecture and product delivery."
            />
            <GlassCard className="p-7">
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Pill key={skill}>{skill}</Pill>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="grid gap-6">
            {focusAreas.map((area) => (
              <GlassCard
                key={area.title}
                className="p-7 transition duration-300 hover:-translate-y-1"
              >
                <h3 className="text-xl font-semibold text-white">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/62">
                  {area.text}
                </p>
              </GlassCard>
            ))}
            <GlassCard className="p-7">
              <p className="text-sm uppercase tracking-[0.24em] text-white/45">
                Education
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-white">
                {education.degree}
              </h3>
              <p className="mt-2 text-cyan-200/90">{education.school}</p>
              <p className="mt-5 text-sm text-white/58">{education.location}</p>
              <p className="mt-1 text-sm text-white/58">{education.period}</p>
            </GlassCard>
          </div>
        </section>

        <section id="contact" className="py-16">
          <GlassCard className="p-8 md:p-10 lg:p-12">
            <div className="mb-8 text-center">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/75">
                Contact
              </p>
              <h2 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
                Let&apos;s build something alive.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/60">
                Reach out for AI products, backend architecture, full-stack
                roles, or systems that need both depth and polish.
              </p>
            </div>
            <ContactForm email={profile.email} />
          </GlassCard>
        </section>
      </div>
    </main>
  );
}
