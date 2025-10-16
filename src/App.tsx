import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ratings from './components/Ratings';
import Features from './components/Features';
import CardManagement from './components/CardManagement';
import Payments from './components/Payments';
import Steps from './components/Steps';
import WhyUs from './components/WhyUs';
import Customers from './components/Customers';
import Integrations from './components/Integrations';
import Blog from './components/Blog';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Ratings />
      <Features />
      <CardManagement />
      <Payments />
      <Steps />
      <WhyUs />
      <Customers />
      <Integrations />
      <Blog />
      <CTA />
      <Footer />
    </div>
  );
};

export default App;