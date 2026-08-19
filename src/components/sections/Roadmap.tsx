import { Lightbulb, Glasses, Wrench, TestTube2, BrainCircuit, Rocket } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { Badge } from '../Badge';

const STAGES = [
  { icon: Lightbulb, num: '01', title: 'Ideation', description: 'Research, problem identification, user needs and concept validation.', status: 'done' },
  { icon: Glasses, num: '02', title: 'Initial VR Model', description: 'Virtual operating room + 3D human model.', status: 'current' },
  { icon: Wrench, num: '03', title: 'Advanced Prototype', description: 'Interactive anatomy, surgical tools and procedure simulation.', status: 'next' },
  { icon: TestTube2, num: '04', title: 'Testing', description: 'Testing with medical professionals and trainees.', status: 'next' },
  { icon: BrainCircuit, num: '05', title: 'AI & Medical Imaging', description: 'AI-assisted planning and patient-specific visualization.', status: 'next' },
  { icon: Rocket, num: '06', title: 'Deployment', description: 'Partnerships with medical schools, hospitals and healthcare organizations.', status: 'next' },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Roadmap"
          title="Our path from concept to deployment."
          description="A staged development plan — we are currently at the initial VR model stage."
        />

        <div className="mt-16 overflow-x-auto pb-4">
          <div className="relative flex min-w-[900px] gap-0 lg:min-w-0 lg:grid lg:grid-cols-6 lg:gap-0">
            {/* Connecting line */}
            <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-teal-400/40 via-brand-400/30 to-violet-400/20 lg:block" />

            {STAGES.map((stage, i) => (
              <Reveal key={stage.num} delay={i * 100} className="relative flex flex-col items-center px-3 text-center">
                {/* Node */}
                <div
                  className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-500 ${
                    stage.status === 'done'
                      ? 'border-teal-400/40 bg-teal-500/10 text-teal-300 shadow-glow-cyan'
                      : stage.status === 'current'
                      ? 'border-brand-400/50 bg-gradient-to-br from-brand-500/20 to-violet-500/15 text-white shadow-glow'
                      : 'border-white/10 bg-ink-850 text-slate-500'
                  }`}
                >
                  <stage.icon className="h-8 w-8" strokeWidth={1.6} />
                  {stage.status === 'current' && (
                    <span className="absolute -right-1 -top-1 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-brand-400" />
                    </span>
                  )}
                </div>

                <span className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-600">
                  {stage.num}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-[160px] text-xs leading-relaxed text-slate-400">
                  {stage.description}
                </p>

                {stage.status === 'current' && (
                  <div className="mt-3">
                    <Badge tone="brand">You are here</Badge>
                  </div>
                )}
                {stage.status === 'done' && (
                  <div className="mt-3">
                    <Badge tone="teal">Completed</Badge>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
