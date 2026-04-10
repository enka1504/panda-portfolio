import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GalaxyBackground } from '@/components/GalaxyBackground';
import { profile, projects } from '@/components/portfolio-data';
import { CTAButton, GlassCard, Pill } from '@/components/ui';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      <GalaxyBackground />
      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-8 md:px-10 lg:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-full border border-white/8 bg-black/45 px-5 py-4 backdrop-blur-md">
          <Link href="/" className="text-sm font-semibold tracking-[0.28em] text-cyan-200/85">
            ← BACK TO PORTFOLIO
          </Link>
          <CTAButton href={`mailto:${profile.email}`}>Email Ryan</CTAButton>
        </div>

        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/78">{project.company}</p>
            <h1 className="text-5xl font-semibold tracking-tight text-white md:text-6xl">{project.title}</h1>
            <p className="text-lg leading-8 text-white/64">{project.description}</p>
            <p className="text-base leading-8 text-white/52">{project.detail}</p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <CTAButton href={`mailto:${profile.email}?subject=${encodeURIComponent(`Regarding ${project.title}`)}`}>
                Start Conversation
              </CTAButton>
              <CTAButton href="/#projects" secondary>
                More Projects
              </CTAButton>
              <a
                href={project.referenceHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
              >
                {project.referenceLabel}
              </a>
            </div>
          </div>

          <GlassCard className="overflow-hidden p-0">
            <div className="min-h-[26rem]">
              <img src={project.image} alt={project.title} className="h-full min-h-[26rem] w-full object-cover" />
            </div>
          </GlassCard>
        </section>

        <section className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard className="p-7">
            <p className="text-sm uppercase tracking-[0.24em] text-white/45">Outcomes</p>
            <div className="mt-5 grid gap-3">
              {project.outcomes.map((outcome) => (
                <div key={outcome} className="rounded-2xl border border-white/10 bg-white/4 px-4 py-4 text-sm text-white/75">
                  {outcome}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-cyan-300/10 bg-cyan-400/6 p-5 text-sm leading-7 text-white/68">
              Period: {project.period}
            </div>
          </GlassCard>

          <GlassCard className="p-7">
            <p className="text-sm uppercase tracking-[0.24em] text-white/45">Architecture notes</p>
            <ul className="mt-5 grid gap-4 text-sm leading-8 text-white/72">
              {project.architecture.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl border border-white/8 bg-black/16 px-4 py-4">
                  <span className="mt-3 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </section>
      </div>
    </main>
  );
}
