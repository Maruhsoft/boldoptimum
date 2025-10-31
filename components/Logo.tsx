import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'h-8' }) => {
  return (
    <svg 
      className={className} 
      viewBox="0 0 200 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Bold Optimum Logo"
    >
      <path d="M0 5C0 2.23858 2.23858 0 5 0H25C27.7614 0 30 2.23858 30 5V35C30 37.7614 27.7614 40 25 40H5C2.23858 40 0 37.7614 0 35V5ZM10 10V30H20V10H10Z" fill="#D4AF37"/>
      <path d="M40 5C40 2.23858 42.2386 0 45 0H65C76.0457 0 85 8.9543 85 20C85 31.0457 76.0457 40 65 40H45C42.2386 40 40 37.7614 40 35V5ZM50 10V30H65C70.5228 30 75 25.5228 75 20C75 14.4772 70.5228 10 65 10H50Z" fill="#D4AF37"/>
      <text x="95" y="28" fontFamily="Poppins, sans-serif" fontSize="24" fontWeight="600" fill="#1e293b">
        BoldOptimum
      </text>
    </svg>
  );
};

export default Logo;