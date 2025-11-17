
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import Commitment from './components/Commitment';
import WhyUs from './components/WhyUs';
import Projects from './components/Projects';
import Benefits from './components/Benefits';
import TrustedBy from './components/TrustedBy';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <Commitment />
        <Services />
        <WhyUs />
        <Projects />
        <Benefits />
        <TrustedBy />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
