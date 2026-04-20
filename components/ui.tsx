import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { HashLink } from "@/components/HashLink";

export function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-cyan-300/80">
        {eyebrow}
      </p>
      <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      <p className="text-base leading-8 text-white/64 md:text-lg">{text}</p>
    </div>
  );
}

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`glass-panel ${className}`}>{children}</div>;
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/72">
      {children}
    </span>
  );
}

export function CTAButton({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  const className = secondary
    ? "inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
    : "inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,rgba(34,211,238,0.9),rgba(59,130,246,0.95))] px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_14px_40px_rgba(34,211,238,0.18)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_48px_rgba(59,130,246,0.25)]";

  if (href.startsWith("#")) {
    return (
      <HashLink href={href} className={className}>
        {children}
        <ArrowUpRight className="h-4 w-4" />
      </HashLink>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
      <ArrowUpRight className="h-4 w-4" />
    </Link>
  );
}
