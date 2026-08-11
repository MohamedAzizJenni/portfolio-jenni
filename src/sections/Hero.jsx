import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { FadeIn } from '../components/ui/FadeIn';
import { TypewriterText } from '../components/ui/TypewriterText';
import { FloatingLogos } from '../components/ui/FloatingLogos';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <Section id="home" className="min-h-screen flex items-center pt-32 pb-20 relative">
      <FloatingLogos />

      <div className="max-w-4xl relative z-10 pointer-events-none">
        <FadeIn delay={0.1}>
          <div className="flex flex-col gap-4 mb-10 pointer-events-auto">
            <span className="text-accent font-medium tracking-wide flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              Available for freelance projects
            </span>
            <span className="text-secondary text-sm">Based in Tunisia · Working worldwide</span>
          </div>
        </FadeIn>

        <TypewriterText
          text="I build digital experiences that turn ideas into impact."
          className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.15] mb-10 max-w-3xl pointer-events-auto"
        />

        <FadeIn delay={0.8} className="pointer-events-auto">
          <p className="text-lg md:text-xl text-secondary max-w-2xl mb-12 leading-relaxed">
            Hi, I'm Aziz, a frontend-focused full stack developer who turns ideas into clean, modern digital experiences. I specialize in high-converting landing pages, polished websites, and web applications that look great and work even better.
          </p>
        </FadeIn>

        <FadeIn delay={1.0} className="pointer-events-auto">
          <div className="flex flex-wrap items-center gap-6">
            <Button asChild size="lg" className="rounded-full px-8 bg-accent hover:bg-accent-hover text-white transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
              <Link to="/#work">View My Work</Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="rounded-full px-8 text-primary hover:text-accent transition-colors">
              <Link to="/#contact">Let's Work Together</Link>
            </Button>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
