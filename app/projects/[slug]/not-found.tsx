import Link from 'next/link';
import { GalaxyBackground } from '@/components/GalaxyBackground';

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent text-white">
      <GalaxyBackground />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/80">Not found</p>
        <h1 className="mt-4 text-5xl font-semibold">That project page doesn&apos;t exist.</h1>
        <p className="mt-4 text-white/60">Head back to the portfolio and explore the available case studies.</p>
        <Link href="/" className="mt-8 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium hover:bg-white/10">
          Return Home
        </Link>
      </div>
    </main>
  );
}
