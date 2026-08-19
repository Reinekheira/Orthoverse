import { DoorOpen, Eye, HandHeart, TrendingUp } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const STEPS = [
  { icon: DoorOpen, num: '01', title: 'Enter', description: 'Enter the immersive virtual environment.' },
  { icon: Eye, num: '02', title: 'Visualize', description: 'Explore anatomical structures in 3D.' },
  { icon: HandHeart, num: '03', title: 'Practice & Plan', description: 'Practice procedures and prepare surgical approaches in a risk-free environment.' },
  { icon: TrendingUp, num: '04', title: 'Improve', description: 'Use feedback, simulation and future AI capabilities to improve preparation.' },
];

export function HowItWorks() {
  return (
    <section className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="How It Works"
          title="From entering the room to improving your approach."
          description="A clear four-stage workflow designed around how surgeons and trainees actually prepare."
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />

          <div className="grid gap-8 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.num} delay={i * 120}>
                <div className="relative flex flex-col items-center text-center">
                  {/* Node */}
                  <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-ink-850 backdrop-blur-xl shadow-card transition-all duration-500 hover:border-brand-400/40 hover:shadow-glow">
                    <step.icon className="h-9 w-9 text-brand-300" strokeWidth={1.6} />
                    <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-600 text-xs font-bold text-white shadow-glow-sm">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
