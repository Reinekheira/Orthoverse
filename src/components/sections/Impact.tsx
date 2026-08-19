import { ShieldCheck, Repeat, ClipboardCheck, Share2, Users, Globe2, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const IMPACT_AREAS = [
  { icon: ShieldCheck, title: 'Better Medical Training', description: 'Raise the standard of surgical education through immersive, repeatable practice.' },
  { icon: Repeat, title: 'Risk-Free Practice', description: 'Build experience without endangering patients — practice as many times as needed.' },
  { icon: ClipboardCheck, title: 'Improved Surgical Preparation', description: 'Approach complex procedures with deeper understanding and confidence.' },
  { icon: Share2, title: 'Knowledge Sharing', description: 'Enable experienced surgeons to share approaches with trainees in a shared virtual space.' },
  { icon: Users, title: 'Workforce Development', description: 'Help healthcare systems grow their surgical workforce with scalable training tools.' },
  { icon: Globe2, title: 'Accessibility', description: 'Bring high-quality preparation tools to resource-limited healthcare environments.' },
];

export function Impact() {
  return (
    <section className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Impact"
          title="Preparing surgeons, protecting patients."
          description="The potential impact of accessible immersive surgical preparation — visualized."
        />

        {/* Visual flow diagram */}
        <Reveal>
          <div className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/[0.06] via-ink-850 to-violet-500/[0.05] p-8 backdrop-blur-xl md:p-12">
            <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-4">
              {[
                { label: 'Immersive Training', tone: 'from-brand-500/20 to-cyan-500/15 text-brand-200' },
                { label: 'Better Preparation', tone: 'from-cyan-500/20 to-teal-500/15 text-cyan-200' },
                { label: 'Confident Surgeons', tone: 'from-teal-500/20 to-violet-500/15 text-teal-200' },
                { label: 'Safer Outcomes', tone: 'from-violet-500/20 to-brand-500/15 text-violet-200' },
              ].map((node, i, arr) => (
                <div key={node.label} className="flex items-center gap-4 lg:flex-1 lg:flex-col">
                  <div className={`flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${node.tone} text-center text-xs font-semibold backdrop-blur-md`}>
                    {node.label}
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowRight className="h-5 w-5 shrink-0 text-slate-600 lg:rotate-90" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Impact cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {IMPACT_AREAS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 100}>
              <article className="glow-border group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.06]">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-300 transition-transform duration-500 group-hover:scale-110">
                  <item.icon className="h-5 w-5" strokeWidth={1.7} />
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
    </section>
  );
}
