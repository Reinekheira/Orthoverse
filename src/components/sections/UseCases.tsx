import {
  GraduationCap,
  UserCog,
  Stethoscope,
  Hospital,
  School,
  HeartHandshake,
} from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const USE_CASES = [
  { icon: GraduationCap, title: 'Medical Students', description: 'Practice concepts and procedures through immersive visualization.' },
  { icon: UserCog, title: 'Surgical Trainees', description: 'Build practical experience through repeated simulation without putting patients at risk.' },
  { icon: Stethoscope, title: 'Surgeons', description: 'Prepare for complex procedures through advanced visualization and future patient-specific planning.' },
  { icon: Hospital, title: 'Hospitals', description: 'Provide scalable training and collaborative planning tools for medical teams.' },
  { icon: School, title: 'Medical Schools', description: 'Introduce immersive technology into practical medical education.' },
  { icon: HeartHandshake, title: 'NGOs & Health Programs', description: 'Support medical training and capacity-building in resource-limited healthcare environments.' },
];

export function UseCases() {
  return (
    <section id="use-cases" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Use Cases"
          title="Built for everyone in the surgical journey."
          description="From students taking their first steps to experienced surgeons preparing for complex cases."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((uc, i) => (
            <Reveal key={uc.title} delay={(i % 3) * 100}>
              <article className="glow-border group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.06]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-400/25 bg-gradient-to-br from-brand-500/12 to-violet-500/8 text-brand-300 transition-transform duration-500 group-hover:scale-110">
                  <uc.icon className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {uc.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {uc.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
