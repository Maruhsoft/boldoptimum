import React from 'react';
import Logo from './Logo';
import NavLink from './NavLink';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const navLinks = [
    { name: 'Services', href: '#/services' },
    { name: 'About', href: '#/about' },
    { name: 'Portfolio', href: '#/portfolio' },
    { name: 'Contact', href: '#/contact' },
  ];

  return (
    <footer className="bg-slate-100/70">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
             <NavLink href="#/" className="flex-shrink-0" aria-label="Homepage">
                <Logo className="h-10 w-auto"/>
            </NavLink>
            <p className="text-slate-600 text-base">
              Crafting the future of the web with premium, robust technology.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-500 tracking-wider uppercase">Navigation</h3>
                <ul className="mt-4 space-y-4">
                  {navLinks.map((link) => (
                     <li key={link.name}>
                        <NavLink href={link.href} className="text-base text-slate-600 hover:text-amber-600">
                            {link.name}
                        </NavLink>
                     </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-slate-500 tracking-wider uppercase">Contact</h3>
                <ul className="mt-4 space-y-4">
                    <li>
                        <a href="mailto:contact@boldoptimumtechnology.com" className="text-base text-slate-600 hover:text-amber-600">Email</a>
                    </li>
                    <li>
                        <a href="tel:+2348137881985" className="text-base text-slate-600 hover:text-amber-600">Phone</a>
                    </li>
                </ul>
              </div>
            </div>
            <div></div>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-200 pt-8">
          <p className="text-base text-slate-500 xl:text-center">
            &copy; {year} Bold Optimum Technology Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;