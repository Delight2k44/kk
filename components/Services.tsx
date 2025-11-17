
import React from 'react';
import RightArrowIcon from './icons/RightArrowIcon';

const servicesData = [
  {
    title: 'DATA INSTALLATION AND REPAIRS',
    description: 'Structured cabling and network installation for seamless, high-speed connectivity.',
    imageUrl: 'https://images.unsplash.com/photo-1611048264355-2e11099684b3?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    overlay: 'dark',
  },
  {
    title: 'ELECTRICAL SUPPLY AND MAINTENANCE',
    description: 'Comprehensive electrical services, from panel upgrades to routine maintenance, ensuring safety and reliability.',
    imageUrl: 'https://images.unsplash.com/photo-1619623639735-a68a57a8084a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    overlay: 'dark',
  },
  {
    title: 'CCTV INSTALLATION AND REPAIRS',
    description: 'Professional installation and maintenance of high-definition surveillance systems for total peace of mind.',
    imageUrl: 'https://images.unsplash.com/photo-1617221742422-d53c5a7a9a1b?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    overlay: 'dark',
  },
  {
    title: 'SOLAR INSTALLATION AND REPAIR',
    description: 'Expert installation and maintenance for efficient, cost-saving solar power systems.',
    imageUrl: 'https://images.unsplash.com/photo-1594269806353-611bb4f6828a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    overlay: 'orange',
  },
];


const Services: React.FC = () => {
    return (
        <>
            {/* Section 1: Title & Intro */}
            <section className="bg-white text-black py-20 sm:py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Left side: Small title */}
                        <div>
                            <div className="flex items-center gap-x-3">
                                <div className="w-4 h-4 bg-orange-500"></div>
                                <span className="font-semibold text-gray-800 uppercase tracking-wider">
                                    Our Services
                                </span>
                            </div>
                        </div>

                        {/* Right side: Large text and button */}
                        <div className="md:text-right">
                            <p className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-8">
                                We Provide Complete Technical Infrastructure Services For Homes And Businesses From Repairs And Upgrades To Full Installations. Safe, Reliable, & Always Done Right.
                            </p>
                            <a
                                href="#"
                                className="inline-block bg-black text-white font-bold py-3 px-8 rounded-md hover:bg-gray-800 transition-colors duration-300"
                            >
                                View All Services
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 2: Service Grid */}
            <section className="bg-black py-20 sm:py-24">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {servicesData.map((service, index) => (
                            <a href="#" key={index} className="group block relative rounded-lg overflow-hidden h-96 shadow-lg">
                                {/* Background Image */}
                                <img
                                    src={service.imageUrl}
                                    alt={service.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div
                                    className={`absolute inset-0 transition-opacity duration-300 ${
                                        service.overlay === 'orange'
                                            ? 'bg-orange-500/70'
                                            : 'bg-gradient-to-t from-black/90 via-black/60 to-transparent'
                                    }`}
                                />

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 p-6 w-full text-white flex justify-between items-end">
                                    <div className="pr-4">
                                        <h3 className="text-xl font-bold mb-1">{service.title}</h3>
                                        <p className="text-gray-200 text-sm">{service.description}</p>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 transition-all duration-300 group-hover:bg-orange-500 group-hover:scale-110">
                                            <RightArrowIcon className="w-5 h-5 text-white" />
                                        </div>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Services;