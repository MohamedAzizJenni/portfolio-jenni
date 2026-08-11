import { useState } from 'react';
import { Section } from '../components/layout/Section';
import { FadeIn } from '../components/ui/FadeIn';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ProjectModal } from '../components/ui/ProjectModal';
import { projects } from '../data/projects';
import { Link } from 'react-router-dom';

export function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState(null);
  const featuredProjects = projects.slice(0, 3);

  return (
    <Section id="work" className="bg-surface/50 border-t border-border/10 py-24 md:py-32 transition-colors duration-300">
      <FadeIn>
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Selected Work</h2>
            <p className="text-secondary text-lg max-w-xl">
              A showcase of recent projects focusing on design, performance, and user experience.
            </p>
          </div>
          <Link 
            to="/projects" 
            className="group flex items-center gap-2 text-accent font-medium hover:text-accent-hover transition-colors"
          >
            View All Projects
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </FadeIn>

      <div className="flex flex-col gap-24 md:gap-32">
        {featuredProjects.map((project, index) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            index={index} 
            onClick={setSelectedProject}
          />
        ))}
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </Section>
  );
}
