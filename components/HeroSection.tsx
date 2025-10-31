import React from 'react';
import HeroImageScroll from './HeroImageScroll';
import NavLink from './NavLink';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden pt-20">
      <HeroImageScroll />
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-7xl">
          Engineering <span className="text-amber-600">Premium</span> Digital Experiences
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-xl text-slate-600 sm:max-w-3xl">
          At Bold Optimum Technology, we build elegant, high-performance web applications that drive growth and deliver exceptional user experiences.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
          <NavLink
            href="#/contact"
            className="px-8 py-4 border-2 border-amber-500 text-lg font-semibold rounded-md text-amber-600 bg-white hover:bg-amber-500 hover:text-white shadow-lg shadow-amber-500/10 hover:shadow-amber-500/40 transition-all transform hover:-translate-y-1"
          >
            Start Your Project
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;