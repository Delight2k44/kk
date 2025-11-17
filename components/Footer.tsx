
import React from 'react';
import FacebookIcon from './icons/FacebookIcon';
import TwitterIcon from './icons/TwitterIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import InstagramIcon from './icons/InstagramIcon';
import PhoneIcon from './icons/PhoneIcon';
import MailIcon from './icons/MailIcon';
import LocationPinIcon from './icons/LocationPinIcon';


const Footer: React.FC = () => {
    return (
        <footer className="bg-black text-white">
            {/* Top Footer (Call-to-Action Strip) */}
            <div 
                className="py-12"
                style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
                    backgroundSize: '1rem 1rem'
                }}
            >
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left max-w-2xl">
                            We're here to solve your technical infrastructure problems quickly and safely.
                        </h2>
                        <a 
                            href="tel:0818114593"
                            className="bg-orange-500 text-white font-bold text-lg py-4 px-8 rounded-md hover:bg-orange-600 transition-colors duration-300 transform hover:scale-105 flex-shrink-0"
                        >
                            081 811 4593
                        </a>
                    </div>
                </div>
            </div>

            {/* Main Footer Columns */}
            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Column 1: Identity */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Nyaluvhani Holdings.</h3>
                        <p className="text-gray-400 mb-6">
                            Look no further, because Nyaluvhani Holdings is here to illuminate your world with excellence in technical infrastructure services.
                        </p>
                        <div className="flex items-center space-x-4">
                            <a href="#" aria-label="Facebook" className="text-orange-500 hover:text-orange-400 transition-colors"><FacebookIcon className="w-6 h-6" /></a>
                            <a href="#" aria-label="Twitter" className="text-orange-500 hover:text-orange-400 transition-colors"><TwitterIcon className="w-6 h-6" /></a>
                            <a href="#" aria-label="LinkedIn" className="text-orange-500 hover:text-orange-400 transition-colors"><LinkedInIcon className="w-6 h-6" /></a>
                            <a href="#" aria-label="Instagram" className="text-orange-500 hover:text-orange-400 transition-colors"><InstagramIcon className="w-6 h-6" /></a>
                        </div>
                    </div>

                    {/* Column 2: Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Services</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Install & Upgrades</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Diagnosis & Repair</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Faulty & Old Wiring</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Cable Networking</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Solar Systems</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">CCTV & Security</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Pages */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Pages</h3>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Projects</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Team</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Pricing/Rates</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Help & Support</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-x-3">
                                <PhoneIcon className="w-5 h-5 mt-1 text-orange-500 flex-shrink-0" />
                                <span className="text-gray-400">081 811 4593</span>
                            </li>
                            <li className="flex items-start gap-x-3">
                                <MailIcon className="w-5 h-5 mt-1 text-orange-500 flex-shrink-0" />
                                <span className="text-gray-400">Delightchetter@gmail.com</span>
                            </li>
                            <li className="flex items-start gap-x-3">
                                <LocationPinIcon className="w-5 h-5 mt-1 text-orange-500 flex-shrink-0" />
                                <span className="text-gray-400">1724 Roodeport West</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Footer (Copyright Bar) */}
            <div className="border-t border-gray-800">
                <div className="container mx-auto px-6 py-6">
                    <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500 gap-4">
                        <p>&copy; {new Date().getFullYear()} Nyaluvhani Holdings. All Rights Reserved.</p>
                        <div className="flex items-center gap-x-6">
                            <a href="#" className="hover:text-white transition-colors">Help & Support</a>
                            <span className="text-gray-600">|</span>
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
