
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="bg-white text-black py-20 sm:py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center mb-16">
          {/* Left side: Small title */}
          <div>
            <div className="flex items-center gap-x-3 mb-6">
              <div className="w-4 h-4 bg-orange-500"></div>
              <span className="font-semibold text-gray-800 uppercase tracking-wider">
                Contact Us
              </span>
            </div>
          </div>

          {/* Right side: Large text */}
          <div className="md:text-left">
            <p className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              Feel free to reach out today
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-gray-100 p-8 sm:p-12 rounded-lg border border-gray-200">
          <form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              {/* Fast Name */}
              <div>
                <label htmlFor="fast-name" className="block text-sm font-semibold text-gray-800 mb-2">
                  Fast Name*
                </label>
                <input
                  type="text"
                  id="fast-name"
                  name="fast-name"
                  placeholder="Your name"
                  className="w-full bg-transparent border-b-2 border-gray-300 focus:border-orange-500 focus:ring-0 outline-none pb-2 transition-colors duration-300"
                  required
                />
              </div>

              {/* Last Name */}
              <div>
                <label htmlFor="last-name" className="block text-sm font-semibold text-gray-800 mb-2">
                  Last Name*
                </label>
                <input
                  type="text"
                  id="last-name"
                  name="last-name"
                  placeholder="Your name"
                  className="w-full bg-transparent border-b-2 border-gray-300 focus:border-orange-500 focus:ring-0 outline-none pb-2 transition-colors duration-300"
                  required
                />
              </div>

              {/* Phone Number */}
              <div className="md:col-span-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-800 mb-2">
                  Phone Number*
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Number"
                  className="w-full bg-transparent border-b-2 border-gray-300 focus:border-orange-500 focus:ring-0 outline-none pb-2 transition-colors duration-300"
                  required
                />
              </div>

              {/* Email */}
              <div className="md:col-span-2">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">
                  Email*
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  className="w-full bg-transparent border-b-2 border-gray-300 focus:border-orange-500 focus:ring-0 outline-none pb-2 transition-colors duration-300"
                  required
                />
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-800 mb-2">
                  Message*
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Enter your message"
                  className="w-full bg-transparent border-b-2 border-gray-300 focus:border-orange-500 focus:ring-0 outline-none pb-2 transition-colors duration-300 resize-none"
                  required
                ></textarea>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                className="bg-gray-900 text-white font-bold py-3 px-8 rounded-md hover:bg-black transition-colors duration-300"
              >
                Get In Touch With Us
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
