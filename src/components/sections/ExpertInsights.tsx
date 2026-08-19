import { Quote } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const INSIGHTS = [
  {
    quote:
      'The ability to repeatedly practice a procedure in a risk-free environment could meaningfully change how trainees build confidence before stepping into a real operating room.',
    author: 'Medical Professional',
  },
  {
    quote:
      'Visualizing complex anatomy in three dimensions offers a perspective that two-dimensional images and textbooks simply cannot provide.',
    author: 'Healthcare Practitioner',
  },
  {
    quote:
      'In resource-limited settings, scalable training tools like this could help bridge the gap in surgical workforce development.',
    author: 'Medical Professional',
  },
];

export function ExpertInsights() {
  return (
    <section className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Expert Insights"
          title="Validated Through Early Conversations"
          description="During our research phase, we spoke with professionals and gathered early expert insights about the challenges and potential applications of immersive technology in medical training and surgical preparation."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {INSIGHTS.map((item, i) => (
            <Reveal key={i} delay={i * 120}>
              <figure className="glow-border group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.06]">
                <Quote className="h-8 w-8 text-brand-400/40" strokeWidth={1.5} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                  "{item.quote}"
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500/20 to-violet-500/20 text-xs font-semibold text-brand-200">
                    {item.author.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-slate-300">
                    {item.author}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 text-center text-xs text-slate-500">
            These are placeholder insights from early conversations. They will be
            replaced with verified feedback as our research continues.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
