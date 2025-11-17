
import React from 'react';

const benefitsData = [
  {
    step: 'STEP 01',
    title: 'Grade-A Resources',
    description: 'We use only top-quality materials and trusted equipment to ensure every project meets the highest standards. From wiring to complex system fixtures, our Grade-A resources guarantee safety, durability, and long-lasting performance across all your technical needs.',
  },
  {
    step: 'STEP 02',
    title: '24/7 Services',
    description: "Technical issues don't follow a schedule—and neither do we. Our team is available 24/7 to handle emergencies, urgent repairs, and critical service needs whenever they arise, day or night, for all your electrical, data, solar, or CCTV systems.",
  },
  {
    step: 'STEP 03',
    title: 'Innovative Solutions',
    description: 'We leverage the latest technologies and innovative approaches to provide efficient, future-proof solutions. From smart security integrations to advanced solar energy management, we deliver cutting-edge systems designed for peak performance.',
  },
  {
    step: 'STEP 04',
    title: 'Free Evaluations',
    description: 'Get a no-cost, no-pressure evaluation from our experts. Clear, honest advice before any work begins, ensuring you make informed decisions for your electrical, data, solar, or CCTV projects.',
  },
];

const Benefits: React.FC = () => {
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
                  Why Choose Us
                </span>
              </div>
            </div>

            {/* Right side: Large text */}
            <div className="md:text-left">
              <p className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Enjoy Fast, Reliable Service, Expert Solutions, And Long-Term Value – All The Benefits You Need, Right At Your Fingertips.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Benefits Showcase */}
      <section className="bg-white pb-20 sm:pb-24">
        <div className="container mx-auto px-6">
          <div className="bg-gray-50 rounded-lg p-8 sm:p-12 border border-gray-200 shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center">
              {/* Left Column: Image */}
              <div className="lg:col-span-3 h-[500px] rounded-md overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1920&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Technician in a hard hat and safety vest using a diagnostic tool on a complex control panel."
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Column: Numbered Benefits List */}
              <div className="lg:col-span-2 space-y-8">
                {benefitsData.map((benefit, index) => (
                  <div key={index} className="flex flex-col">
                    <span className="text-orange-500 font-bold text-sm tracking-widest mb-2">
                      {benefit.step}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Benefits;
