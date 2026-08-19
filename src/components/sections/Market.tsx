import { Users, School, Stethoscope, Hospital, FlaskConical, HeartHandshake, Globe } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const AUDIENCES = [
  { icon: Users, label: 'Surgical trainees' },
  { icon: School, label: 'Medical schools' },
  { icon: Stethoscope, label: 'Surgeons' },
  { icon: Hospital, label: 'Hospitals' },
  { icon: FlaskConical, label: 'Research institutions' },
  { icon: HeartHandshake, label: 'Healthcare NGOs' },
];

export function Market() {
  return (
    <section id="impact" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Market & Impact"
          icon={Globe}
          title="Built for a growing healthcare need."
          description="The opportunity to improve access to immersive surgical training and preparation is significant — particularly in resource-constrained healthcare environments."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Audiences */}
          <Reveal>
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
              <h3 className="text-lg font-semibold text-white">Our initial market</h3>
              <p className="mt-2 text-sm text-slate-400">
                Orthoverse is designed for the people and institutions that shape
                surgical outcomes across the education and care continuum.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {AUDIENCES.map((a) => (
                  <div
                    key={a.label}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 transition-colors hover:border-brand-400/30 hover:bg-brand-500/5"
                  >
                    <a.icon className="h-5 w-5 text-brand-300" strokeWidth={1.7} />
                    <span className="text-sm font-medium text-slate-200">
                      {a.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Opportunity statement */}
          <Reveal delay={120}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/[0.08] via-ink-850 to-violet-500/[0.06] p-8 backdrop-blur-xl">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                  <Globe className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  Expanding access to surgical preparation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  In many regions, access to high-quality surgical training and
                  preoperative planning tools is limited by cost, infrastructure,
                  and specialist availability. Immersive technology can help
                  close that gap — making repeatable, risk-free preparation
                  available wherever a headset can run.
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-white/10 bg-ink-900/60 p-4">
                <p className="text-xs leading-relaxed text-slate-500">
                  <span className="font-semibold text-slate-300">Note:</span> We
                  do not publish unverified statistics. Verified, sourced
                  figures will be added here as our research progresses.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
