
import React from 'react';
import TelkomLogo from './icons/TelkomLogo';
import CapitecLogo from './icons/CapitecLogo';
import NedbankLogo from './icons/NedbankLogo';
import InterconnectSystemLogo from './icons/InterconnectSystemLogo';

const logos = [
  { Component: TelkomLogo, name: 'Telkom' },
  { Component: CapitecLogo, name: 'Capitec' },
  { Component: NedbankLogo, name: 'Nedbank' },
  { Component: InterconnectSystemLogo, name: 'Interconnect System' },
];

const TrustedBy: React.FC = () => {
  return (
    <section className="relative bg-black py-20 sm:py-24">
      {/* Subtle background texture */}
      <div 
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: 'radial-gradient(circle at top, rgba(120, 113, 108, 0.08), transparent 40%)',
        }}
        aria-hidden="true"
      ></div>
      <div className="relative container mx-auto px-6 text-center">
        <p className="text-sm text-gray-400 mb-8">
          Trusted by leading companies in South Africa's industry and infrastructure.
        </p>
        <div className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-lg shadow-2xl p-8">
          <div className="flex flex-wrap justify-center items-center gap-x-12 sm:gap-x-16 gap-y-10">
            {logos.map(({ Component, name }, index) => (
              <div key={index} className="flex-shrink-0 group" title={name}>
                <Component className="h-9 text-gray-400 transition-all duration-300 ease-in-out group-hover:text-white group-hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
