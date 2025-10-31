import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <h2 className="text-base font-semibold text-amber-600 tracking-wider uppercase">About Us</h2>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              Pioneering Technology with Purpose
            </p>
            <p className="mt-4 text-xl text-slate-600">
              Bold Optimum Technology Ltd was founded on the principle of delivering exceptional digital products without unnecessary complexity. We believe in the power of robust, well-architected code to solve real-world problems.
            </p>
            <div className="mt-6 space-y-4 text-slate-600">
              <p>
                Our team is comprised of dedicated professionals who are passionate about technology and committed to client success. We focus on building long-term partnerships, providing transparent communication and reliable support throughout the development lifecycle.
              </p>
              <p>
                We leverage the proven stability of core technologies to build systems that are not only powerful today but are also ready for the challenges of tomorrow.
              </p>
            </div>
          </div>
          <div className="mt-10 lg:mt-0" aria-hidden="true">
            <div className="relative p-2 rounded-lg bg-amber-500/10 ring-1 ring-amber-500/20 shadow-lg">
               <img 
                className="rounded-lg shadow-xl" 
                src="https://picsum.photos/seed/developer-desk/600/500"
                alt="A modern developer workspace with multiple monitors displaying code"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;