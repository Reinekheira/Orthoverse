import { Building2, CreditCard, Package, HeartHandshake, Landmark, Coins, Trophy, Handshake, Users } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const REVENUE = [
  { icon: CreditCard, title: 'Institutional subscriptions', description: 'Recurring access for medical schools and training programs.' },
  { icon: Building2, title: 'Hospital & university licensing', description: 'On-premise or cloud licensing for larger institutions.' },
  { icon: Package, title: 'Training packages', description: 'Curated procedural modules for specific surgical disciplines.' },
  { icon: HeartHandshake, title: 'NGO & health program partnerships', description: 'Tiered or sponsored access for capacity-building initiatives.' },
  { icon: Landmark, title: 'Grants & innovation funding', description: 'Public-sector and foundation grants for medical innovation.' },
];

const FUNDING = [
  { icon: Trophy, label: 'Innovation competitions' },
  { icon: Landmark, label: 'Grants' },
  { icon: Building2, label: 'Healthcare organizations' },
  { icon: Handshake, label: 'Strategic partnerships' },
  { icon: Users, label: 'Investors' },
];

export function BusinessModel() {
  return (
    <section className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Business Model"
          title="A sustainable path to growth."
          description="Our planned revenue model is designed to serve institutions of all sizes while keeping the platform accessible where it matters most."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Revenue streams */}
          <div className="lg:col-span-2">
            <Reveal>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-cyan-400">
                Potential revenue streams
              </h3>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {REVENUE.map((r, i) => (
                <Reveal key={r.title} delay={(i % 2) * 80}>
                  <div className="glow-border group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.06]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-400/25 bg-brand-500/10 text-brand-300 transition-transform duration-500 group-hover:scale-110">
                      <r.icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <h4 className="mt-3.5 text-sm font-semibold text-white">
                      {r.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {r.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Funding */}
          <div>
            <Reveal delay={120}>
              <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-violet-400">
                Funding early development
              </h3>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-violet-500/[0.06] to-transparent p-6 backdrop-blur-xl">
                <ul className="space-y-3">
                  {FUNDING.map((f) => (
                    <li
                      key={f.label}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors hover:border-violet-400/30 hover:bg-violet-500/5"
                    >
                      <f.icon className="h-5 w-5 text-violet-300" strokeWidth={1.7} />
                      <span className="text-sm font-medium text-slate-200">
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  We do not present unrealistic financial projections. Our
                  focus is on building credibility through delivered milestones.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
