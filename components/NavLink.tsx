import React from 'react';

interface NavLinkProps {
  href: string;
  className?: string;
  'aria-label'?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ href, className, onClick, children, ...props }) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // Only change hash if it's different to avoid redundant re-renders and history entries
    if (window.location.hash !== href) {
        window.location.hash = href;
    }
    if (onClick) {
      onClick();
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
};

export default NavLink;
