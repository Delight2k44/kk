import React, { useState } from 'react';
import PlayIcon from './icons/PlayIcon';
import VideoModal from './VideoModal';

const stats = [
  { value: '425+', label: 'Effective Projects' },
  { value: '250+', label: 'Dedicated Team Members' },
  { value: '350+', label: 'Industry Certifications' },
  { value: '240+', label: 'Satisfied Clients' },
];

const Commitment: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // A professional, relevant stock video about engineering/technology.
  // Parameters ensure autoplay and a clean viewing experience.
  const videoUrl = "https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1&rel=0&modestbranding=1&showinfo=0";

  return (
    <>
      <section className="bg-black py-20 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1920&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="A diverse team of professionals collaborating around a table, showcasing teamwork and commitment to quality."
              className="w-full h-auto object-cover rounded-lg"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
              <button
                onClick={() => setIsModalOpen(true)}
                aria-label="Play video about our commitment"
                className="group w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-orange-500/80 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50"
              >
                <PlayIcon className="w-10 h-10 text-white" />
              </button>
            </div>

            <div className="relative mt-[-80px] z-10">
               <div className="bg-black/70 backdrop-blur-md p-8 rounded-lg shadow-2xl">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                      {stats.map((stat) => (
                          <div key={stat.label}>
                          <p className="text-4xl lg:text-5xl font-extrabold text-white">{stat.value}</p>
                          <p className="text-sm text-gray-300 mt-2">{stat.label}</p>
                          </div>
                      ))}
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        videoUrl={videoUrl}
      />
    </>
  );
};

export default Commitment;