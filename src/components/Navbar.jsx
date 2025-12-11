import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add background color only when scrolled
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-green-800/95 backdrop-blur-sm shadow-lg py-3' : 'bg-transparent py-5'
    }`}>
      {/* THE FIX: 'container mx-auto px-8 md:px-16' 
         - px-8: Pushes logo away from the left edge on mobile.
         - md:px-16: Pushes it even further right on laptops.
      */}
      <div className="container mx-auto px-8 md:px-16 flex justify-between items-center">
        
        {/* Logo Section */}
        <a href="#" className="flex items-center group">
          <span className="text-3xl mr-2 filter drop-shadow-md group-hover:scale-110 transition-transform">🌿</span>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-white tracking-wide leading-none drop-shadow-md">TerraBite</span>
          </div>
        </a>

        {/* Desktop Menu - Centered & Spaced */}
        <div className="hidden md:flex space-x-10 items-center">
          <NavLink href="#home" text="Home" />
          <NavLink href="#products" text="Our Snacks" />
          <NavLink href="#process" text="Process" />
          
          {/* CTA Button */}
          <a href="#contact" className="bg-white text-green-800 font-bold py-2 px-6 rounded-full hover:bg-yellow-300 transition duration-300 shadow-md transform hover:-translate-y-0.5">
            Contact Us
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-green-900 absolute w-full top-full left-0 border-t border-green-700">
          <div className="flex flex-col p-6 space-y-4 text-center">
            <a href="#home" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Home</a>
            <a href="#products" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Our Snacks</a>
            <a href="#process" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Process</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-white text-lg font-medium">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

// Helper for Links
const NavLink = ({ href, text }) => (
  <a href={href} className="text-white hover:text-yellow-300 font-semibold transition duration-300 relative group text-lg shadow-sm">
    {text}
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
  </a>
);

export default Navbar;