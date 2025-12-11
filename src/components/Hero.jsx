import React, { useState, useEffect } from 'react';

const Hero = () => {
  // 1. The Image Data
  const slides = [
    {
      id: 1,
      image: "/images/hero-bg.png", 
      title: "Snack Smart. Live Healthy.",
      subtitle: "100% natural dehydrated fruit. No sugar added. Just pure crunch."
    },
    {
      id: 2,
      image: "/images/hero-bg-2.jpg", 
      title: "Fuel Your Adventure.",
      subtitle: "Lightweight, mess-free, and nutrient-dense. The perfect hiking companion."
    },
    {
      id: 3,
      image: "/images/hero-bg-3.jpg", 
      title: "From Farm to Bag.",
      subtitle: "Sourced directly from local orchards to support our community."
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // 2. Auto-Play Logic (5 Seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] flex items-center bg-gray-900 overflow-hidden">
      
      {/* BACKGROUND SLIDER */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Image */}
          <img
            src={slide.image}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          {/* Dark Overlay (Important for text readability) */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
      ))}

      {/* CONTENT LAYER */}
      {/* Using 'px-8 md:px-16' to match the Navbar alignment perfectly */}
      <div className="relative z-10 container mx-auto px-8 md:px-16 pt-20">
        <div className="max-w-2xl text-left">
          
          {/* Badge */}
          <div className="inline-block mb-6 bg-green-600/90 backdrop-blur-md px-4 py-1 rounded-full border border-green-400">
             <span className="text-white text-sm font-bold tracking-wide uppercase">
               🌿 Locally Sourced
             </span>
          </div>

          {/* Animated Text */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            {slides[currentSlide].title}
          </h1>
          
          <p className="text-xl text-gray-100 mb-10 font-medium leading-relaxed max-w-lg drop-shadow-md">
            {slides[currentSlide].subtitle}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#products" className="bg-green-500 hover:bg-green-600 text-white text-lg font-bold py-4 px-8 rounded-full transition transform hover:scale-105 shadow-xl text-center">
              View Our Snacks
            </a>
            <a href="#process" className="bg-transparent border-2 border-white hover:bg-white hover:text-green-800 text-white text-lg font-bold py-4 px-8 rounded-full transition text-center">
              How It's Made
            </a>
          </div>
        </div>
      </div>

      {/* SLIDER DOTS (Bottom) */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full h-3 ${
              currentSlide === index ? "bg-green-500 w-12" : "bg-white/50 w-3 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;