
import React from 'react';
import RightArrowIcon from './icons/RightArrowIcon';

const projectsData = [
  {
    title: 'Electrical Systems Modernization',
    description: 'Protect your home or business with advanced electrical security solutions, from surge protection and backup systems to smart monitoring and access control. Our expert team ensures your property stays safe, secure, and powered—day and night.',
    imageUrl: 'https://images.unsplash.com/photo-1581092921462-692036d3e839?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Technician wearing safety gear working on a complex electrical control panel.',
    layout: 'imageLeft',
  },
  {
    title: 'Advanced Data Network & Diagnostic',
    description: 'Our advanced data network diagnostic services identify issues quickly and accurately to keep your systems running safely and efficiently. Using advanced tools and expert insight, we troubleshoot problems and provide clear, effective solutions you can trust.',
    imageUrl: 'https://images.unsplash.com/photo-1520085612258-c8aeef5950a0?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Professional working on a data server rack with a laptop in a modern data center.',
    layout: 'imageRight',
  },
  {
    title: 'Solar & CCTV Integrated Solution',
    description: 'We provide safe, efficient solar and CCTV installation services for homes, offices, and commercial spaces. From green energy systems to full security camera setups, our certified technicians ensure every installation meets the highest standards for quality and safety.',
    imageUrl: 'https://images.unsplash.com/photo-1505364812372-d3733a6231c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Technician in a hard hat installing solar panels on a rooftop.',
    layout: 'imageLeft',
  },
];

const Projects: React.FC = () => {
  return (
    <>
      {/* Section 1: Introduction */}
      <section className="bg-white text-black py-20 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            {/* Left side: Small title */}
            <div>
              <div className="flex items-center gap-x-3 mb-6">
                <div className="w-4 h-4 bg-orange-500"></div>
                <span className="font-semibold text-gray-800 uppercase tracking-wider">
                  Our Projects
                </span>
              </div>
            </div>

            {/* Right side: Large text */}
            <div className="md:text-left">
              <p className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Explore The Variety Of Projects We've Successfully Delivered, Each Showcasing Our Commitment To Quality, Precision, & Expert Service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Projects Showcase Grid */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <div className="container mx-auto px-6 space-y-12">
          {projectsData.map((project, index) => (
            <div key={index} className="bg-white p-6 sm:p-8 rounded-lg border border-gray-200 shadow-sm overflow-hidden">
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center`}>
                {/* Image */}
                <div className={`h-96 rounded-md overflow-hidden ${project.layout === 'imageRight' ? 'lg:order-last' : ''}`}>
                  <img src={project.imageUrl} alt={project.imageAlt} className="w-full h-full object-cover"/>
                </div>

                {/* Text Block */}
                <div className="flex flex-col items-start h-full">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">{project.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">{project.description}</p>
                  <a href="#" className="inline-flex items-center gap-x-2 bg-gray-100 text-gray-800 font-semibold py-3 px-6 rounded-md hover:bg-gray-200 transition-colors duration-300">
                    <span>View Project</span>
                    <RightArrowIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
          
          {/* Section 3: Call to Action */}
          <div className="text-center pt-12">
            <a
              href="#"
              className="bg-gray-900 text-white font-bold py-4 px-10 rounded-md hover:bg-black transition-colors duration-300"
            >
              View All Projects
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;