import { Target, Eye, Sparkles, Glasses, BrainCircuit, HeartPulse, Box, User } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';
import { Badge } from '../Badge';

const PILLARS = [
  { icon: Glasses, label: 'VR' },
  { icon: BrainCircuit, label: 'AI' },
  { icon: HeartPulse, label: 'Healthcare' },
  { icon: Box, label: '3D Visualization' },
];

const TEAM = [
  { name: 'Team Member', role: 'Role to be added' },
  { name: 'Team Member', role: 'Role to be added' },
  { name: 'Team Member', role: 'Role to be added' },
];

export function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="About Us"
          title="Young innovators at the intersection of spatial computing and healthcare."
          description="We are building technology where VR, AI, healthcare, and 3D visualization converge — to make surgical preparation safer, more accessible, and more effective."
        />

        {/* Pillars */}
        <Reveal>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {PILLARS.map((p) => (
              <div
                key={p.label}
                className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 backdrop-blur-md"
              >
                <p.icon className="h-5 w-5 text-brand-300" strokeWidth={1.7} />
                <span className="text-sm font-semibold text-white">{p.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Mission / Vision / Why */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              description:
                'To make high-quality surgical training and preoperative planning accessible through immersive technology — so every surgeon can rehearse before they operate.',
            },
            {
              icon: Eye,
              title: 'Our Vision',
              description:
                'A future where spatial computing and AI empower medical professionals to prepare with confidence, regardless of their location or resources.',
            },
            {
              icon: Sparkles,
              title: 'Why We Started',
              description:
                'We saw a gap between the complexity of modern surgery and the tools available to prepare for it. Immersive technology offers a new way to close that gap.',
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 120}>
              <article className="glow-border group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.06]">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-400/25 bg-gradient-to-br from-brand-500/12 to-violet-500/8 text-brand-300 transition-transform duration-500 group-hover:scale-110">
                  <item.icon className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Team */}
        <div className="mt-16">
          <Reveal>
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-white">The Team</h3>
              <p className="mt-2 text-sm text-slate-400">
                Profile cards will be updated with real team information.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="glow-border group rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.06]">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-brand-500/15 to-violet-500/15 text-brand-200">
                    <User className="h-9 w-9" strokeWidth={1.5} />
                  </div>
                  <h4 className="mt-4 text-base font-semibold text-white">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-sm text-slate-400">{member.role}</p>
                  <div className="mt-3 flex justify-center">
                    <Badge tone="slate">Editable card</Badge>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
