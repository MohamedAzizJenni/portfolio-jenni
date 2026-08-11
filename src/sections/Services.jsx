import { Section } from '../components/layout/Section';
import { FadeIn } from '../components/ui/FadeIn';
import { services } from '../data/services';

export function Services() {
  return (
    <Section id="services">
      <FadeIn>
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Services</h2>
          <p className="text-secondary text-lg max-w-xl">
            Comprehensive digital solutions tailored to elevate your business.
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <FadeIn key={service.id} delay={index * 0.1} className="group">
              <div className="p-8 rounded-3xl bg-surface/30 border border-surface-highlight hover:bg-surface/60 transition-colors duration-500 h-full">
                <div className="w-14 h-14 rounded-2xl bg-surface-highlight flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-accent/20 transition-all duration-500">
                  <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <p className="text-secondary leading-relaxed">{service.description}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
