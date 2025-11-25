import React from 'react';

const Hero = () => {
  return (
    // 'pt-24' adds padding to the top so the fixed Navbar doesn't cover the text
    <section id="home" className="bg-green-50 pt-28 pb-12 md:pt-36 md:pb-24 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center">
        
        {/* Left Side: Text Content */}
        <div className="md:w-1/2 flex flex-col items-start text-left mb-10 md:mb-0 z-10">
           
           {/* Badge for Key Value Proposition */}
          <span className="bg-orange-100 text-orange-800 text-sm font-bold px-3 py-1 rounded-full mb-4 border border-orange-200">
             🌿 Locally Sourced & 100% Natural
          </span>
          
          {/* Headline from Source [1] */}
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Snack Smart. <br />
            <span className="text-green-700">Live Healthy.</span>
          </h1>
          
          {/* Subtext: Addressing the "Transparency" and "Health" problem [10, 12] */}
          <p className="text-lg text-gray-700 mb-8 max-w-lg leading-relaxed">
            Experience the crunch of pure fruit. TerraBite is shelf-stable, nutrient-dense, 
            and contains <b>zero added sugars or preservatives</b>. Perfect for your busy lifestyle.
          </p>
          
          {/* Call to Actions */}
          <div className="flex space-x-4">
            <a href="#products" className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-8 rounded-lg transition duration-300 shadow-lg transform hover:-translate-y-1">
              View Snacks
            </a>
            <a href="#process" className="border-2 border-green-700 text-green-700 hover:bg-green-100 font-bold py-3 px-8 rounded-lg transition duration-300">
              Why Dehydrated?
            </a>
          </div>
        </div>

        {/* Right Side: Hero Image */}
        <div className="md:w-1/2 relative flex justify-center">
           {/* Decorative background blob (optional for visual flair) */}
           <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
           <div className="absolute -bottom-8 left-20 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
           
           {/* Main Image */}
          <img
            src="/images/hero-bg.png"
            alt="Healthy Dried Fruit Snacks"
            className="relative rounded-2xl shadow-2xl w-full max-w-md object-cover h-80 md:h-[450px] border-4 border-white"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;