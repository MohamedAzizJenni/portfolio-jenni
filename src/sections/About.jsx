import { Section } from '../components/layout/Section';
import { FadeIn } from '../components/ui/FadeIn';

import portrait from '../assets/images/portrait.png';

export function About() {
  return (
    <Section id="about" className="bg-surface/30 border-y border-border/10 py-24 md:py-32 transition-colors duration-300">
      <FadeIn>
        <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">About Me</h2>
            <p className="text-xl text-secondary leading-relaxed mb-6">
              I'm a Full Stack Web Developer with a strong focus on frontend development and modern web design.
            </p>
            <p className="text-lg text-secondary leading-relaxed mb-6">
              I enjoy turning ideas into clean, responsive, and engaging digital experiences from conversion-focused landing pages to complete web and mobile applications.
            </p>
            <p className="text-lg text-secondary leading-relaxed">
              Whether it's building a responsive web interface or a cross-platform mobile experience, my goal is always to deliver polished, scalable, and user-centric solutions.
            </p>
          </div>
          <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-surface-highlight/30 border border-border/10 overflow-hidden flex items-center justify-center transition-colors duration-300">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent opacity-60"></div>
              <img src={portrait} alt="Jenni Mohammed Aziz" className="w-full h-full object-cover object-top relative z-10 drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </FadeIn>
    </Section>
  );
}
