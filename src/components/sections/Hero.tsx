import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { HeroVisual } from '../HeroVisual';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:pt-36">
      {/* Grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-faint mask-fade-b opacity-40" />

      <div className="container-px relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left: copy */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              Currently in early-stage prototype development
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Rehearse Before
              <br />
              <span className="gradient-text">You Operate.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
              An immersive VR and AI platform designed to transform surgical
              training and preoperative planning through visualization,
              simulation, and collaboration.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <a href="#platform" className="btn-primary w-full sm:w-auto">
                Explore the Platform
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#prototype" className="btn-ghost w-full sm:w-auto">
                <Play className="h-4 w-4" />
                View Our Prototype
              </a>
            </div>

            <p className="mt-8 text-sm text-slate-500">
              From medical education to surgical preparation, we are building a
              safer space to learn, visualize, and prepare.
            </p>
          </div>

          {/* Right: visual */}
          <div className="relative">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
