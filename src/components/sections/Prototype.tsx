import { ArrowRight, Glasses, Box, Layers, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../Reveal';
import { Badge } from '../Badge';

const FEATURES = [
  { icon: Glasses, label: 'Virtual operating room' },
  { icon: Box, label: '3D human anatomical model' },
  { icon: Layers, label: 'VR environment' },
  { icon: CheckCircle2, label: 'Basic scene & model integration' },
];

export function Prototype() {
  return (
    <section id="prototype" className="relative py-24">
      <div className="container-px">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Visual mockup */}
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-500/20 via-cyan-500/10 to-violet-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-850 shadow-card">
                {/* Top bar */}
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/60" />
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    Orthoverse VR — Operating Room
                  </span>
                  <Badge tone="cyan">Initial VR Environment</Badge>
                </div>

                {/* Mockup scene */}
                <div className="relative aspect-[4/3] bg-gradient-to-b from-ink-800 to-ink-950">
                  {/* Floor grid */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-1/2 opacity-30"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(34,211,238,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.2) 1px, transparent 1px)',
                      backgroundSize: '40px 40px',
                      transform: 'perspective(400px) rotateX(60deg)',
                      transformOrigin: 'bottom',
                    }}
                  />

                  {/* Operating room walls hint */}
                  <div className="absolute left-6 top-6 h-2/3 w-px bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent" />
                  <div className="absolute right-6 top-6 h-2/3 w-px bg-gradient-to-b from-transparent via-violet-400/20 to-transparent" />

                  {/* Surgical light */}
                  <div className="absolute left-1/2 top-8 h-16 w-16 -translate-x-1/2 rounded-full bg-gradient-to-b from-white/20 to-transparent blur-md" />
                  <div className="absolute left-1/2 top-10 h-10 w-32 -translate-x-1/2 rounded-[50%] border border-cyan-400/20 bg-cyan-400/5" />

                  {/* Central anatomical model */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <svg viewBox="0 0 120 200" className="h-44 animate-float drop-shadow-[0_0_20px_rgba(34,211,238,0.25)]" fill="none">
                      <defs>
                        <linearGradient id="protoGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#74c0ff" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.5" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M60 12c-8 0-14 6-14 14 0 5 2 9 6 12-10 3-18 10-20 22l-4 28c-1 4 2 7 6 7h4l3 30c0 3 2 5 5 5h28c3 0 5-2 5-5l3-30h4c4 0 7-3 6-7l-4-28c-2-12-10-19-20-22 4-3 6-7 6-12 0-8-6-14-14-14z"
                        fill="rgba(27,130,245,0.06)"
                        stroke="url(#protoGrad)"
                        strokeWidth="1.2"
                      />
                      <line x1="60" y1="40" x2="60" y2="120" stroke="url(#protoGrad)" strokeWidth="0.6" strokeDasharray="2 2" />
                    </svg>
                  </div>

                  {/* HUD overlay */}
                  <div className="absolute left-4 top-12 rounded-lg border border-white/10 bg-ink-900/70 px-3 py-2 backdrop-blur-md">
                    <p className="text-[10px] font-semibold text-cyan-400">VR ENVIRONMENT</p>
                    <p className="text-[10px] text-slate-500">Scene loaded</p>
                  </div>
                  <div className="absolute bottom-4 right-4 rounded-lg border border-white/10 bg-ink-900/70 px-3 py-2 backdrop-blur-md">
                    <p className="text-[10px] font-semibold text-violet-400">3D MODEL</p>
                    <p className="text-[10px] text-slate-500">Anatomy active</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={120}>
            <div className="section-eyebrow">
              <Glasses className="h-3.5 w-3.5" />
              Current Prototype
            </div>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Where We Are Today
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              Our current build establishes the foundation for an immersive
              surgical environment. It is the first development stage toward
              interactive surgical simulation and AI-assisted planning.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <div
                  key={f.label}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-md"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/10 text-brand-300">
                    <f.icon className="h-4.5 w-4.5" strokeWidth={1.8} />
                  </div>
                  <span className="text-sm font-medium text-slate-200">
                    {f.label}
                  </span>
                </div>
              ))}
            </div>

            <a href="#prototype" className="btn-primary mt-8">
              See the Prototype
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
