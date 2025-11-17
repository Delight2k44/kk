
import React, { useState } from 'react';
import StarIcon from './icons/StarIcon';
import LeftArrowIcon from './icons/LeftArrowIcon';
import RightArrowIcon from './icons/RightArrowIcon';

const testimonialsData = [
  {
    quote: "The level of professionalism and attention to detail is unmatched. They handled our complex solar and electrical integration flawlessly. They truly understand our needs and deliver beyond expectations.",
    name: "Johnathan Davies",
    title: "CTO, TechSolutions Inc.",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&h=300&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    quote: "We needed a complete CCTV and data network upgrade, and Nyaluvhani Holdings was reliable, quick, and highly professional. The project was finished on time and the security system is top-notch.",
    name: "Sarah Mchunu",
    title: "Managing Director, Capitec Branch",
    imageUrl: "https://images.unsplash.com/photo-1544717297-fa95b9ee9640?q=80&w=300&h=300&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    quote: "Exceptional service! Their emergency electrical response saved our operations. Their team is knowledgeable, efficient, and they prioritize safety above all else. Highly recommended for any technical needs.",
    name: "Mr. L. Ndimande",
    title: "Commercial Property Owner",
    imageUrl: "https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=300&h=300&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? testimonialsData.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === testimonialsData.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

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
                  Our clients say
                </span>
              </div>
            </div>

            {/* Right side: Large text */}
            <div className="md:text-left">
              <p className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                We're proud to cultivate strong client relationships. See what our clients have to say about our technical expertise and service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Testimonials Slider */}
      <section className="bg-white pb-20 sm:pb-24">
        <div className="container mx-auto px-6">
          <div className="relative">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {testimonialsData.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm flex flex-col sm:flex-row items-start gap-8">
                      <img
                        src={testimonial.imageUrl}
                        alt={testimonial.name}
                        className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-grow">
                        <div className="flex items-center mb-3">
                          {[...Array(5)].map((_, i) => (
                            <StarIcon key={i} className="w-5 h-5 text-orange-500" />
                          ))}
                        </div>
                        <blockquote className="text-lg text-gray-700 italic mb-4">
                          "{testimonial.quote}"
                        </blockquote>
                        <p className="font-bold text-gray-900">{testimonial.name}</p>
                        <p className="text-gray-600">{testimonial.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center sm:justify-start items-center gap-x-4 mt-8">
               <button
                  onClick={prevSlide}
                  aria-label="Previous testimonial"
                  className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  <LeftArrowIcon className="w-6 h-6" />
                </button>
                <button
                  onClick={nextSlide}
                  aria-label="Next testimonial"
                  className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-colors"
                >
                  <RightArrowIcon className="w-6 h-6" />
                </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testimonials;
