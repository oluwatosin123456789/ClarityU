import React from 'react';

const Payments: React.FC = () => {
  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-3xl font-bold mb-4">Pay invoices on time across borders</h2>
          <p className="text-gray-600 mb-4">Send and receive payments swiftly without any extra charges within 24 hours or less. Make international transactions a piece of cake and automated approvals.</p>
          <p className="text-gray-600">Avoid fees and penalties, and ensure early payment discounts and automated approvals.</p>
          <button className="bg-transparent text-black border border-black px-4 py-2 rounded-md mt-4">Learn More</button>
        </div>
        <div className="flex justify-center items-center">
          <img
            src="/images/gridtwo.png"  
            alt="Cards Interface"  
            className="h-auto max-w-full object-contain rounded-lg shadow-xl opacity-90 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </section>
  );
};

export default Payments;