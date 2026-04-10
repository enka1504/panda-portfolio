"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project } from "@/components/portfolio-data";

export function HeroProjectCarousel({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [projects.length]);

  const active = projects[activeIndex];

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[1.9rem] border border-white/10 bg-black/30">
        <div className="relative aspect-[16/9] overflow-hidden">
          {projects.map((project, index) => (
            <div
              key={project.slug}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === activeIndex
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(1,3,12,0.02),rgba(1,3,12,0.18)_40%,rgba(1,3,12,0.38))]" />
              <div className="absolute left-4 top-4 rounded-full border border-cyan-300/25 bg-black/35 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-cyan-100/90 backdrop-blur-sm">
                Featured project visual
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 border-t border-white/8 bg-[linear-gradient(180deg,rgba(2,5,16,0.82),rgba(2,4,12,0.96))] p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/70">
                {active.company}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                {active.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-white/68">
                {active.heroBlurb}
              </p>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/56">
              {active.period}
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={active.referenceHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-white/12 bg-[linear-gradient(135deg,rgba(34,211,238,0.9),rgba(59,130,246,0.95))] px-4 py-2 text-sm font-medium text-white/85 transition duration-200 hover:bg-white/10"
            >
              {active.referenceLabel}
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {projects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group overflow-hidden rounded-2xl border text-left transition duration-200 ${
              index === activeIndex
                ? "border-cyan-300/40 bg-white/8 shadow-[0_0_28px_rgba(34,211,238,0.1)]"
                : "border-white/8 bg-white/4 hover:border-white/14 hover:bg-white/6"
            }`}
            aria-label={`Show ${project.title}`}
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
