
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section className="bg-white text-black py-20 sm:py-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="max-w-3xl">
          <div className="flex items-center gap-x-3 mb-6">
            <div className="w-4 h-4 bg-orange-500"></div>
            <span className="font-semibold text-orange-500 uppercase tracking-wider">
              About Us
            </span>
          </div>
          <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            At Nyaluvhani Holdings, We're Committed To Quality Workmanship And
            Dependable Service. Our Certified Team Delivers Expert Technical
            Solutions For Homes And Businesses Alike.
          </p>
          <div className="mt-10">
            <a
              href="#"
              className="bg-orange-500 text-white font-bold py-3 px-8 rounded-md hover:bg-orange-600 transition-colors duration-300"
            >
              More About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
