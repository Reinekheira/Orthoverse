import {
  Glasses,
  Box,
  ScanEye,
  Users,
  Hand,
  ScanLine,
  BrainCircuit,
  BarChart3,
  Clock,
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { Badge } from '../Badge';

const FEATURES = [
  { icon: Glasses, title: 'VR Surgical Environment', description: 'A fully immersive virtual operating room for training and preparation.', soon: false },
  { icon: Box, title: '3D Anatomical Models', description: 'Detailed 3D human anatomy with spatial depth and interactivity.', soon: false },
  { icon: ScanEye, title: 'Interactive Visualization', description: 'Rotate, zoom, and explore anatomical structures from any angle.', soon: false },
  { icon: Users, title: 'Collaborative Planning', description: 'Multi-user sessions for teams to learn and plan together in VR.', soon: false },
  { icon: Hand, title: 'Procedure Simulation', description: 'Practice procedural steps in a repeatable, risk-free environment.', soon: false },
  { icon: ScanLine, title: 'Medical Imaging Integration', description: 'Import and visualize DICOM data for patient-specific anatomy.', soon: true },
  { icon: BrainCircuit, title: 'AI-Assisted Planning', description: 'AI-driven insights to support surgical approach selection.', soon: true },
  { icon: BarChart3, title: 'Performance & Training Analytics', description: 'Track progress and identify areas for improvement over time.', soon: true },
];

export function Features() {
  return (
    <section className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Features"
          title="A premium platform for immersive surgical preparation."
          description="Core capabilities available today, with advanced AI and imaging features on our roadmap."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 80}>
              <article
                className={`group h-full rounded-2xl border p-6 backdrop-blur-xl transition-all duration-500 ${
                  f.soon
                    ? 'border-dashed border-violet-400/25 bg-violet-500/[0.03] hover:border-violet-400/40 hover:bg-violet-500/[0.06]'
                    : 'glow-border border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-500 group-hover:scale-110 ${
                      f.soon
                        ? 'border-violet-400/30 bg-violet-500/10 text-violet-300'
                        : 'border-brand-400/25 bg-gradient-to-br from-brand-500/12 to-cyan-500/8 text-brand-300'
                    }`}
                  >
                    <f.icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  {f.soon && (
                    <Badge tone="violet">
                      <Clock className="h-3 w-3" /> Coming Soon
                    </Badge>
                  )}
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {f.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
