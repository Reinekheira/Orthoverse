import { useState, type FormEvent } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { SectionHeading } from '../SectionHeading';
import { Reveal } from '../Reveal';

const ROLES = [
  'Hospital',
  'Medical School',
  'NGO',
  'Surgeon',
  'Student/Trainee',
  'Investor',
  'Other',
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Contact"
          title="Start a Conversation"
          description="Interested in testing, partnering with, or supporting the platform? We'd love to hear from you."
        />

        <div className="mx-auto mt-14 max-w-2xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl shadow-card sm:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-violet-500/10 blur-3xl" />

              {submitted ? (
                <div className="relative flex flex-col items-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-teal-400/30 bg-teal-500/10 text-teal-300">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-white">
                    Thank you for reaching out
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-400">
                    Your message has been recorded. We will get back to you soon
                    to continue the conversation.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-ghost mt-6"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="form-input"
                      />
                    </Field>
                    <Field label="Email" htmlFor="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@organization.org"
                        className="form-input"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Organization" htmlFor="organization">
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        placeholder="Your institution"
                        className="form-input"
                      />
                    </Field>
                    <Field label="Role" htmlFor="role">
                      <select id="role" name="role" className="form-input" defaultValue="">
                        <option value="" disabled>
                          Select your role
                        </option>
                        {ROLES.map((r) => (
                          <option key={r} value={r} className="bg-ink-850">
                            {r}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Message" htmlFor="message">
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us how you'd like to collaborate or learn more..."
                      className="form-input resize-none"
                    />
                  </Field>

                  <button type="submit" className="btn-primary w-full">
                    <Send className="h-4 w-4" />
                    Start a Conversation
                  </button>

                  <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
                    <MessageSquare className="h-3.5 w-3.5" />
                    Prefer email? Reach us at{' '}
                    <a
                      href="mailto:hello@orthoverse.io"
                      className="inline-flex items-center gap-1 text-brand-300 hover:text-brand-200"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      hello@orthoverse.io
                    </a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          border-radius: 0.875rem;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(8,11,22,0.6);
          padding: 0.7rem 1rem;
          font-size: 0.875rem;
          color: #e2e8f0;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .form-input::placeholder { color: #64748b; }
        .form-input:focus {
          outline: none;
          border-color: rgba(27,130,245,0.5);
          box-shadow: 0 0 0 3px rgba(27,130,245,0.15);
        }
        .form-input option { color: #e2e8f0; }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
