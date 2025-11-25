import React from 'react';

const Process = () => {
  const steps = [
    {
      id: 1,
      title: "Local Sourcing",
      description: "We partner with local farms to select only the freshest, high-quality fruits.",
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      )
    },
    {
      id: 2,
      title: "Prep & Slice",
      description: "Fruits are washed and uniformly sliced. No chemicals, just precise preparation.",
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
      )
    },
    {
      id: 3,
      title: "Gentle Dehydration",
      description: "We use low heat (55-70°C) for 6-12 hours. This removes water but keeps the vitamins.",
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
      )
    },
    {
      id: 4,
      title: "Sealed Fresh",
      description: "Quality checked and vacuum sealed immediately to ensure a 6-12 month shelf life.",
      icon: (
        <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      )
    }
  ];

  return (
    <section id="process" className="py-20 bg-green-50">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-green-600 font-bold uppercase tracking-wider text-sm">Transparency</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Seed to Snack</h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We believe in keeping it simple. Our unique dehydration process preserves the nutrients 
            that other processing methods destroy.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connector Line (Hidden on mobile, visible on lg screens) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-1 bg-green-200 -z-10 transform translate-y-4"></div>

          {steps.map((step) => (
            <div key={step.id} className="bg-white p-6 rounded-xl shadow-md text-center relative z-10 border-t-4 border-green-500">
              
              {/* Icon Bubble */}
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                {step.icon}
              </div>

              {/* Step Number */}
              <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-bl-lg rounded-tr-lg">
                Step {step.id}
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;