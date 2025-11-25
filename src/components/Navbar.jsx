import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Using 'fixed' to keep navbar at the top, and 'z-50' to stay above content
    <nav className="bg-green-700 text-white shadow-lg fixed w-full z-50 top-0 left-0">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo / Brand Name */}
        <div className="text-2xl font-bold tracking-wide flex items-center">
           {/* Simple leaf emoji as a placeholder icon to match the 'Natural' brand identity */}
          <span className="mr-2">🌿</span> 
          TerraBite
        </div>

        {/* Desktop Menu (Hidden on mobile) */}
        <div className="hidden md:flex space-x-8 font-medium">
          <a href="#home" className="hover:text-green-200 transition duration-300">Home</a>
          <a href="#products" className="hover:text-green-200 transition duration-300">Our Snacks</a>
          <a href="#process" className="hover:text-green-200 transition duration-300">How It's Made</a>
          <a href="#contact" className="hover:text-green-200 transition duration-300">Contact</a>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="focus:outline-none text-white hover:text-green-200"
          >
            {/* SVG for Hamburger Icon / X Close Icon */}
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown (Visible only when isOpen is true) */}
      {isOpen && (
        <div className="md:hidden bg-green-800 pb-4 px-4">
          <a href="#home" className="block py-2 hover:text-green-300" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#products" className="block py-2 hover:text-green-300" onClick={() => setIsOpen(false)}>Our Snacks</a>
          <a href="#process" className="block py-2 hover:text-green-300" onClick={() => setIsOpen(false)}>How It's Made</a>
          <a href="#contact" className="block py-2 hover:text-green-300" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;