import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-white pt-38 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-7xl font-bold text-black mb-8">
          Save more and get <br/>visibility on your money
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Know where your spend is going and manage your finances <br/> more efficiently with Milestone.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-3xl font-semibold">
          Try on browser →
        </button>
        
          <div className="mt-10 overflow-hidden rounded-lg shadow-xl">
          <img
            src="https://i.pinimg.com/1200x/de/9e/98/de9e98ae60c3a1f77f4771cbd041f44d.jpg"
            alt="Dashboard"
            className="w-full h-[650px] object-cover object-top mx-auto"
          />
        </div>

        </div>
    </section>
  );
};

export default Hero;
