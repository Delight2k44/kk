import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1920&h=1080&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Two professionals collaborating in a modern server room, showcasing expertise in technical infrastructure."
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/60"></div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 container mx-auto px-6">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
          The <span className="text-orange-500">Experts</span> In Reliable Power, Security, and Data.
        </h1>
        <p className="text-lg text-gray-200 max-w-3xl mx-auto mb-8">
          Comprehensive electrical, solar, CCTV, and data solutions delivered by certified and experienced technicians.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="bg-white text-black font-bold py-3 px-8 rounded-md hover:bg-gray-200 transition-transform duration-300 transform hover:scale-105"
          >
            Book A Free Site Assessment
          </a>
          <a
            href="#"
            className="bg-orange-500 text-white font-bold py-3 px-8 rounded-md hover:bg-orange-600 transition-transform duration-300 transform hover:scale-105"
          >
            View All Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;