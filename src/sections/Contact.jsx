import { useState } from 'react';
import { Section } from '../components/layout/Section';
import { FadeIn } from '../components/ui/FadeIn';
import { Button } from '../components/ui/Button';
import { Mail, Globe, ArrowRight, ExternalLink, GitFork } from 'lucide-react';

// Replace these with your real URLs when ready
const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/mohammedazizjenni/',
  github: 'https://github.com/MohamedAzizJenni',
  fiverr: 'https://www.fiverr.com/s/kLdaoPA',
  upwork: 'https://www.upwork.com/freelancers/~01ba4a4b9478d8e206?mp_source=share',
  email: 'mohammedazizjenni@gmail.com',
};

function SocialRow({ icon: Icon, label, sub, href, external }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="flex items-center gap-4 p-4 rounded-2xl hover:bg-surface border border-transparent hover:border-border/10 transition-all group"
    >
      <div className="w-12 h-12 rounded-full bg-surface-highlight flex items-center justify-center text-secondary group-hover:text-accent transition-colors shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium">{label}</p>
        <p className="text-sm text-secondary truncate">{sub}</p>
      </div>
      <ArrowRight className="w-5 h-5 text-secondary opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
    </a>
  );
}

export function Contact() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    
    // Open default mail client
    window.location.href = `mailto:mohammedazizjenni@gmail.com?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      setStatus('success');
      e.target.reset();
      setTimeout(() => setStatus('idle'), 4000);
    }, 500);
  }

  const inputClass =
    'w-full bg-surface/60 border border-border/10 rounded-xl px-4 py-3 text-primary placeholder-secondary/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50 transition-all duration-200';

  return (
    <Section id="contact" className="py-24 md:py-32 border-t border-border/10 transition-colors duration-300">
      <FadeIn>
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Have a project in mind?
          </h2>
          <p className="text-2xl md:text-3xl text-secondary">
            Let's build something worth clicking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-24 items-start">

          {/* ── Contact Form ─────────────────────────────────────── */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-secondary">
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className={inputClass}
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-secondary">
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className={inputClass}
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-secondary">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className={`${inputClass} resize-y min-h-[140px]`}
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={status === 'loading' || status === 'success'}
                className="w-full md:w-auto h-12 px-10 rounded-full bg-accent hover:bg-accent-hover text-white font-medium transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Sending…' : status === 'success' ? '✓ Message Sent!' : 'Send Message'}
              </Button>

              {status === 'error' && (
                <p className="text-sm text-red-400 mt-2">
                  Something went wrong. Please try reaching out via email instead.
                </p>
              )}
            </form>
          </div>

          {/* ── Social Panel ──────────────────────────────────────── */}
          <div className="lg:col-span-2">
            <div className="bg-surface/40 border border-border/10 rounded-3xl p-6 space-y-1 transition-colors duration-300">
              <h3 className="text-lg font-semibold px-4 pb-3 border-b border-border/10 mb-3">
                Connect with me
              </h3>
              <SocialRow icon={ExternalLink} label="LinkedIn" sub="linkedin.com/in/" href={SOCIAL_LINKS.linkedin} external />
              <SocialRow icon={GitFork} label="GitHub" sub="github.com/" href={SOCIAL_LINKS.github} external />
              <SocialRow icon={Globe} label="Fiverr" sub="fiverr.com/" href={SOCIAL_LINKS.fiverr} external />
              <SocialRow icon={Globe} label="Upwork" sub="upwork.com/" href={SOCIAL_LINKS.upwork} external />
              <SocialRow icon={Mail} label="Email" sub={SOCIAL_LINKS.email} href={`mailto:${SOCIAL_LINKS.email}`} />
            </div>
          </div>

        </div>
      </FadeIn>
    </Section>
  );
}
