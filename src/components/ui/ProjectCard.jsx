import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export function ProjectCard({ project, index, onClick }) {
  return (
    <motion.div 
      className="group relative flex flex-col md:flex-row gap-8 md:gap-16 items-center cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onClick={() => onClick(project)}
    >
      <div className="w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden bg-surface-highlight relative shadow-lg group-hover:shadow-accent/5 transition-shadow duration-500">
        <div className="absolute inset-0 bg-gradient-to-tr from-surface-highlight to-surface opacity-50 transition-colors duration-300"></div>
        <div className="absolute inset-0 flex items-center justify-center text-primary/10 font-bold text-6xl select-none transition-colors duration-300">
          {project.title.substring(0,2).toUpperCase()}
        </div>
        <div className="absolute inset-0 bg-surface/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-secondary text-sm font-mono tracking-wider transition-colors duration-300">{project.category}</span>
          <span className="h-px bg-border/20 flex-1 transition-colors duration-300"></span>
        </div>
        <h3 className="text-3xl md:text-4xl font-semibold mb-4 text-primary group-hover:text-accent transition-colors duration-300 flex items-center gap-3">
          {project.title}
          <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-4 translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 text-accent" />
        </h3>
        <p className="text-secondary text-lg mb-6 leading-relaxed max-w-md">
          {project.shortDescription}
        </p>
        <div className="flex flex-wrap gap-3">
          {project.technologies.slice(0, 3).map((tech, i) => (
            <span key={i} className="px-4 py-1.5 rounded-full border border-border/20 text-sm text-secondary tracking-wide group-hover:border-accent/50 transition-colors duration-300">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-4 py-1.5 rounded-full border border-border/20 text-sm text-secondary tracking-wide transition-colors duration-300">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
