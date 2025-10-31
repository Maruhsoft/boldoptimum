import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Preloader: React.FC = () => {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFadingOut(true);
    }, 1500); // Start fading out before App unmounts it

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-50 transition-opacity duration-500 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="animate-[pulse_1.5s_ease-in-out_infinite]">
        <Logo className="h-12 w-auto" />
      </div>
    </div>
  );
};

export default Preloader;