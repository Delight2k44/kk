import React from 'react';
import ClockIcon from './icons/ClockIcon';
import WalletIcon from './icons/WalletIcon';
import LockIcon from './icons/LockIcon';
import WrenchIcon from './icons/WrenchIcon';

const coreValues = [
  {
    icon: <ClockIcon className="w-10 h-10 text-orange-500" />,
    title: 'Swift Response',
    description: 'When technical issues strike, time matters. Our team is ready to respond quickly and efficiently, minimizing downtime and restoring power, security, or data with speed, safety, and precision you can rely on.',
  },
  {
    icon: <WalletIcon className="w-10 h-10 text-orange-500" />,
    title: 'Affordable Solutions',
    description: 'We provide high-quality technical infrastructure services at prices that fit your budget. No hidden fees – just honest, efficient work you can count on for lasting value.',
  },
  {
    icon: <LockIcon className="w-10 h-10 text-orange-500" />,
    title: 'Safety First',
    description: 'We prioritize your safety in every job. Our certified technicians follow strict safety protocols to ensure your home or business is secure and your electrical, data, and security systems are functioning properly.',
  },
  {
    icon: <WrenchIcon className="w-10 h-10 text-orange-500" />,
    title: 'Trusted Experts',
    description: "With years of experience and a commitment to excellence, our team of trusted experts delivers reliable technical solutions. Whether it's routine maintenance or emergency repairs, you can count on us for safe, efficient, and top-quality service.",
  },
];

const WhyUs: React.FC = () => {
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
                  Why us?
                </span>
              </div>
            </div>

            {/* Right side: Large text */}
            <div className="md:text-left">
              <p className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Dependable, Efficient Technical Infrastructure Services Delivered By Trusted Professionals On Time, On Budget, And Done Right The First Time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Core Values Grid */}
      <section className="bg-gray-50 py-20 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm flex flex-col">
                <div className="mb-6">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{value.description}</p>
                <a href="#" className="font-semibold text-orange-500 hover:text-orange-600 transition-colors duration-300 self-start">
                  Learn More →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyUs;
