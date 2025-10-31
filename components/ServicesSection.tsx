import React from 'react';
import type { Service } from '../types';
import CodeIcon from './icons/CodeIcon';
import SecurityIcon from './icons/SecurityIcon';
import CloudIcon from './icons/CloudIcon';
import AiIcon from './icons/AiIcon';
import ConsultingIcon from './icons/ConsultingIcon';
import QaIcon from './icons/QaIcon';
import EnterpriseIcon from './icons/EnterpriseIcon';
import ProductIcon from './icons/ProductIcon';
import EmergingTechIcon from './icons/EmergingTechIcon';
import SupportIcon from './icons/SupportIcon';


const services: Service[] = [
  {
    icon: <CodeIcon />,
    title: 'Software Development Services',
    subServices: [
        'Custom Software Development',
        'Mobile & Web App Development',
        'API Development & Integration',
        'UI/UX Design & Prototyping',
        'Software Re-engineering',
    ],
  },
  {
    icon: <CloudIcon />,
    title: 'Cloud & DevOps Services',
    subServices: [
        'Cloud Migration & Deployment',
        'DevOps & CI/CD Automation',
        'Infrastructure as Code (IaC)',
        'Containerisation & Orchestration',
        'Cloud Security & Compliance',
    ],
  },
  {
    icon: <AiIcon />,
    title: 'Artificial Intelligence & Data Services',
    subServices: [
        'Machine Learning Model Development',
        'Data Engineering & Pipelines',
        'Business Intelligence (BI)',
        'AI Automation & Chatbots',
        'Generative AI Solutions',
    ],
  },
  {
    icon: <SecurityIcon />,
    title: 'Cybersecurity & Compliance',
    subServices: [
        'Vulnerability Assessment & Pen Testing',
        'Network Security & Zero Trust',
        'Identity & Access Management (IAM)',
        'Incident Response & Forensics',
        'Compliance Audits (ISO, SOC 2, GDPR)',
    ],
  },
  {
    icon: <ConsultingIcon />,
    title: 'Consulting & Digital Transformation',
    subServices: [
        'IT Strategy & Enterprise Architecture',
        'Digital Transformation Roadmapping',
        'Agile & Lean Consulting',
        'Technology Stack Evaluation',
        'Change Management & Training',
    ],
  },
  {
    icon: <QaIcon />,
    title: 'Quality Assurance & Testing',
    subServices: [
        'Manual & Automated Testing',
        'Performance & Load Testing',
        'Security & Regression Testing',
        'Mobile & Cross-Browser Testing',
        'CI/CD Integration',
    ],
  },
  {
    icon: <EnterpriseIcon />,
    title: 'Enterprise Solutions',
    subServices: [
        'ERP & CRM Implementation',
        'E-commerce Platform Development',
        'Document & Workflow Automation',
        'Headless Commerce Solutions',
        'System Integrations',
    ],
  },
    {
    icon: <ProductIcon />,
    title: 'Product & Platform Engineering',
    subServices: [
        'MVP Development for Startups',
        'Full Product Lifecycle Management',
        'API-first & Microservices Design',
        'SaaS Platform Development',
        'Scalable Architecture',
    ],
  },
  {
    icon: <EmergingTechIcon />,
    title: 'Emerging Technologies',
    subServices: [
        'Blockchain & dApp Development',
        'Internet of Things (IoT) Solutions',
        'Augmented & Virtual Reality (XR)',
        'Quantum Computing Research',
        'Decentralised Systems',
    ],
  },
    {
    icon: <SupportIcon />,
    title: 'Managed IT & Support Services',
    subServices: [
        '24/7 IT Support & Monitoring',
        'System Administration & Patching',
        'Backup & Disaster Recovery',
        'Helpdesk & Remote Assistance',
        'Business Continuity Planning',
    ],
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 hover:border-amber-400/50 hover:shadow-amber-500/10 transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
      <div className="flex-shrink-0">
        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-amber-500/10 text-amber-600">
          {service.icon}
        </div>
      </div>
      <h3 className="mt-6 text-xl font-bold text-slate-800">{service.title}</h3>
      <ul className="mt-4 space-y-2 text-slate-600 text-base flex-1">
        {service.subServices.map((item, index) => (
          <li key={index} className="flex items-start">
            <svg className="flex-shrink-0 h-5 w-5 text-amber-500 mr-3 mt-0.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
);


const ServicesSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-slate-100/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-amber-600 tracking-wider uppercase">Our Services</h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
            What We Offer
          </p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            We specialize in providing top-tier solutions across the entire technology spectrum.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;