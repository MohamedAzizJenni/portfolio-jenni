import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, GitFork } from 'lucide-react';
import { Button } from './Button';

export function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 lg:p-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-background/90 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative w-full h-full md:h-auto md:max-h-full max-w-5xl bg-surface border border-border/10 md:rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10 transition-colors duration-300"
          >
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-border/10 bg-surface/50 backdrop-blur-xl sticky top-0 z-20 transition-colors duration-300">
              <div>
                <h2 className="text-xl md:text-3xl font-bold tracking-tight">{project.title}</h2>
                <p className="text-accent text-xs md:text-sm font-mono mt-1">{project.category}</p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-surface-highlight transition-colors text-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 md:p-10 custom-scrollbar relative">
              <div className="w-full aspect-video bg-surface-highlight rounded-xl border border-border/10 mb-8 md:mb-12 flex items-center justify-center relative overflow-hidden group transition-colors duration-300">
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-50" />
                <span className="text-4xl md:text-6xl font-bold text-primary/10 select-none transition-colors duration-300">
                  {project.title.substring(0, 2).toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-12">
                <div className="lg:col-span-2 space-y-10 md:space-y-12">
                  <section>
                    <h3 className="text-xl font-semibold mb-4 text-primary">Project Overview</h3>
                    <p className="text-secondary leading-relaxed md:text-lg">{project.fullDescription}</p>
                  </section>

                  {project.features && project.features.length > 0 && (
                    <section>
                      <h3 className="text-xl font-semibold mb-4 text-primary">Key Features</h3>
                      <ul className="space-y-3">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3 text-secondary">
                            <span className="text-accent mt-1.5 md:mt-1">•</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>

                <div className="space-y-8 md:space-y-10">
                  <section>
                    <h3 className="text-lg font-semibold mb-4 text-primary">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="px-3 py-1.5 rounded-full bg-surface-highlight border border-border/10 text-sm text-secondary transition-colors duration-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h3 className="text-lg font-semibold mb-4 text-primary">Links</h3>
                    {project.liveUrl && (
                      <Button asChild className="w-full justify-between group h-12">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          Live Demo
                          <ExternalLink className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </a>
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button asChild variant="outline" className="w-full justify-between group h-12">
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">
                          Source Code
                          <GitFork className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
                        </a>
                      </Button>
                    )}
                  </section>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
