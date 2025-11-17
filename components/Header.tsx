
import React from 'react';

const Header: React.FC = () => {
  const navLinks = ['About Us', 'Services', 'Case Studies/Projects', 'Contact'];

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-white">
          Nyaluvhani Holdings
        </a>
        <ul className="hidden md:flex items-center space-x-8">
          <li>
            <a href="#" className="text-orange-500 font-semibold">
              Home
            </a>
          </li>
          {navLinks.map((link) => (
            <li key={link}>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300">
                {link}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="bg-orange-500 text-white font-bold py-2 px-6 rounded-md hover:bg-orange-600 transition-colors duration-300"
        >
          Get A Quote
        </a>
      </nav>
    </header>
  );
};

export default Header;
