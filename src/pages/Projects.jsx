import { useState } from 'react';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ProjectModal } from '../components/ui/ProjectModal';
import { FadeIn } from '../components/ui/FadeIn';
import { projects } from '../data/projects';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main className="pt-32 min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <FadeIn>
          <div className="mb-20">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">All Projects</h1>
            <p className="text-secondary text-lg max-w-xl">
              A complete archive of my recent work, including web applications, landing pages, and digital experiences.
            </p>
          </div>
        </FadeIn>

        <div className="flex flex-col gap-24 md:gap-32">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              onClick={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </main>
  );
}
