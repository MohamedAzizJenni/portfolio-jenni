import { cn } from '../../utils/cn';

export function Section({ id, className, children, containerClass }) {
  return (
    <section id={id} className={cn("py-20 md:py-32", className)}>
      <div className={cn("max-w-7xl mx-auto px-6 md:px-12 lg:px-24", containerClass)}>
        {children}
      </div>
    </section>
  );
}
