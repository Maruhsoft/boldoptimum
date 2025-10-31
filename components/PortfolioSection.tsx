import React, { useState } from 'react';
import type { Project } from '../types';
import Modal from './Modal';

const projects: Project[] = [
  {
    imageUrl: 'https://picsum.photos/seed/dashboard-ui/800/600',
    category: 'E-commerce',
    title: 'Enterprise Retail Platform',
    description: 'A fully custom e-commerce solution with advanced inventory management and a secure payment gateway, built on a robust and scalable architecture.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/analytics-app/800/600',
    category: 'SaaS',
    title: 'Project Management Tool',
    description: 'A collaborative software-as-a-service platform for teams to manage tasks, track progress, and communicate effectively. Features real-time updates and customizable workflows.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/financial-chart/800/600',
    category: 'FinTech',
    title: 'Client Data Portal',
    description: 'A secure web portal for a financial firm, allowing clients to access their data and reports through a role-based access system with two-factor authentication.',
  },
  {
    imageUrl: 'https://picsum.photos/seed/medical-interface/800/600',
    category: 'Healthcare',
    title: 'Patient Booking System',
    description: 'An efficient and secure appointment scheduling system for a network of clinics, handling thousands of bookings daily while ensuring HIPAA compliance.',
  },
];

const PortfolioCard: React.FC<{ project: Project; onClick: () => void }> = ({ project, onClick }) => (
    <div 
      className="group relative overflow-hidden rounded-lg shadow-lg aspect-[4/3] border-2 border-slate-200 hover:border-amber-400/50 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <p className="text-sm font-semibold text-amber-400 uppercase tracking-wider">{project.category}</p>
            <h3 className="text-xl font-bold text-white mt-1">{project.title}</h3>
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                <p className="text-slate-200 text-sm">
                    Click to learn more
                </p>
            </div>
        </div>
    </div>
);


const PortfolioSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="py-20 sm:py-32 bg-slate-100/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-amber-600 tracking-wider uppercase">Our Work</h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            Success Stories
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Check out some of the solutions we've delivered to our valued clients.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <PortfolioCard key={project.title} project={project} onClick={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>
      
      <Modal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)}>
        {selectedProject && (
          <div>
            <img src={selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-auto object-cover rounded-lg mb-4" />
            <p className="text-sm font-semibold text-amber-600 uppercase tracking-wider">{selectedProject.category}</p>
            <h3 className="text-2xl font-bold text-slate-900 mt-1 mb-2">{selectedProject.title}</h3>
            <p className="text-slate-600">{selectedProject.description}</p>
          </div>
        )}
      </Modal>

    </section>
  );
};

export default PortfolioSection;