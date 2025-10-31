import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0); // Scroll to top on page change
    };

    window.addEventListener('hashchange', handleHashChange);

    // Set initial route
    if (!window.location.hash) {
      window.location.hash = '#/';
    }
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderPage = () => {
    switch (route) {
      case '#/services':
        return <ServicesPage />;
      case '#/about':
        return <AboutPage />;
      case '#/portfolio':
        return <PortfolioPage />;
      case '#/contact':
        return <ContactPage />;
      case '#/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen antialiased selection:bg-amber-400/20">
      <div className="fixed top-0 left-0 w-full h-full z-[-2] bg-slate-50"></div>
      <div className="fixed top-0 left-1/4 w-[150vw] h-[150vh] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(212,175,55,0.07)_0%,rgba(212,175,55,0)_50%)] animate-[pulse_12s_infinite_ease-in-out] pointer-events-none z-[-1]"></div>
      
      <Header />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;