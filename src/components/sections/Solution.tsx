import {
  Glasses,
  Box,
  ClipboardCheck,
  Users,
  Stethoscope,
  BrainCircuit,
  ScanLine,
  Check,
  Clock,
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { Badge } from '../Badge';

const AVAILABLE = [
  { icon: Glasses, title: 'Immersive VR Training', description: 'Step into a fully immersive virtual operating room built for surgical education.' },
  { icon: Box, title: '3D Anatomical Visualization', description: 'Explore a 3D human anatomical model with interactive spatial depth.' },
  { icon: Users, title: 'Collaborative Surgical Preparation', description: 'A shared virtual space designed for teams to learn and prepare together.' },
  { icon: Stethoscope, title: 'Procedure Simulation', description: 'Practice procedural concepts in a repeatable, risk-free virtual environment.' },
];

const PLANNED = [
  { icon: ClipboardCheck, title: 'Preoperative Planning', description: 'Plan surgical approaches using advanced visualization and simulation tools.' },
  { icon: BrainCircuit, title: 'AI-Assisted Analysis', description: 'Leverage AI to support surgical preparation and decision-making.' },
  { icon: ScanLine, title: 'DICOM / Patient-Specific Visualization', description: 'Integrate medical imaging for patient-specific anatomical planning.' },
];

export function Solution() {
  return (
    <section id="platform" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="The Solution"
          title="A virtual environment for better preparation."
          description="Orthoverse brings surgical training and planning into an immersive spatial environment — combining VR, 3D visualization, and future AI capabilities."
        />

        <div className="mt-14 space-y-10">
          {/* Available now */}
          <div>
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <Badge tone="teal">
                  <Check className="h-3 w-3" /> Available in our current build
                </Badge>
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {AVAILABLE.map((item, i) => (
                <Reveal key={item.title} delay={i * 80}>
                  <article className="glow-border group h-full rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-6 backdrop-blur-xl transition-all duration-500 hover:from-white/[0.08]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-300 transition-transform duration-500 group-hover:scale-110">
                      <item.icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Planned */}
          <div>
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <Badge tone="violet">
                  <Clock className="h-3 w-3" /> Planned capabilities
                </Badge>
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PLANNED.map((item, i) => (
                <Reveal key={item.title} delay={i * 80}>
                  <article className="group h-full rounded-2xl border border-dashed border-violet-400/25 bg-violet-500/[0.04] p-6 backdrop-blur-xl transition-all duration-500 hover:border-violet-400/40 hover:bg-violet-500/[0.07]">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300 transition-transform duration-500 group-hover:scale-110">
                        <item.icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <Badge tone="violet">Coming Soon</Badge>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
