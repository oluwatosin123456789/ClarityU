import React from 'react';

const CardManagement: React.FC = () => {
  return (
    <section className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Manage all your cards in one place</h2>
          <p className="text-gray-600 mb-4">Consolidate and simplify. Get comprehensive insights on your finances. Connect bank account and credit cards for milestones.</p>
          <ul className="list-disc pl-5 text-gray-600">
            <li>No hidden fees. Guaranteed.</li>
            <li>100% security garaunteed.</li>
            <li>No tranining or Maintainance Needed.</li>
          </ul>
        </div>
        <div className="flex justify-center items-center">
          <img
            src="/images/gridone.png"  
            alt="Cards Interface"  
            className="h-auto max-w-full object-contain rounded-lg shadow-xl opacity-90 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </section>
  );
};

export default CardManagement;