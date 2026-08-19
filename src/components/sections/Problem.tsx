import { GraduationCap, Eye, Hospital } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const PROBLEMS = [
  {
    icon: GraduationCap,
    title: 'Limited practical training',
    description:
      'Medical trainees have limited opportunities to repeatedly practice complex procedures in risk-free environments.',
  },
  {
    icon: Eye,
    title: 'Difficult preoperative visualization',
    description:
      'Complex anatomy and procedures can be difficult to fully visualize using conventional preparation methods.',
  },
  {
    icon: Hospital,
    title: 'Limited specialized resources',
    description:
      'Healthcare systems with limited surgical workforce and infrastructure need scalable tools for training and preparation.',
  },
];

export function Problem() {
  return (
    <section className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="The Challenge"
          title="Preparing for surgery shouldn't begin when the patient enters the room."
          description="Surgical excellence depends on preparation — yet today's training and planning tools remain limited by access, cost, and the constraints of the physical world."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PROBLEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <article className="glow-border group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.05]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-400/30 bg-gradient-to-br from-brand-500/15 to-cyan-500/10 text-brand-300 transition-transform duration-500 group-hover:scale-110">
                  <item.icon className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
                <span className="mt-5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
                  0{i + 1}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
