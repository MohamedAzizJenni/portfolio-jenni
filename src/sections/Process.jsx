import { Section } from '../components/layout/Section';
import { FadeIn } from '../components/ui/FadeIn';

const steps = [
  { num: "01", title: "Discover", desc: "Understanding your goals, audience, and project requirements." },
  { num: "02", title: "Design", desc: "Crafting wireframes and visual designs that align with your brand." },
  { num: "03", title: "Develop", desc: "Building the solution with clean code and modern technologies." },
  { num: "04", title: "Launch", desc: "Testing, optimizing, and deploying your project to the world." }
];

export function Process() {
  return (
    <Section id="process">
      <FadeIn>
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Process</h2>
          <p className="text-secondary text-lg max-w-xl mx-auto">
            A streamlined approach to bringing your ideas to life.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <FadeIn key={step.num} delay={index * 0.1}>
            <div className="pt-8 border-t border-surface-highlight">
              <span className="text-accent font-mono text-sm tracking-widest mb-4 block">{step.num}</span>
              <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
              <p className="text-secondary leading-relaxed">{step.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
