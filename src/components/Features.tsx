import React from 'react';

const Features: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center bg-white py-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-0">
          <div className="md:col-span-2 bg-black text-white p-8 rounded-tl-xl rounded-bl-xl md:rounded-tr-none rounded-br-none overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Accounting software that handles it all.</h2>
            <button className="bg-lime-400 text-black px-6 py-3 rounded-full font-semibold uppercase tracking-wide">See All Features ↑</button>
          </div>
          <div className="md:col-span-1 bg-white text-black p-6 rounded-tr-xl rounded-br-xl md:rounded-tl-none md:rounded-bl-none shadow-md">
            <svg className="w-10 h-10 mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 4.5a2.25 2.25 0 110 4.5 2.25 2.25 0 010-4.5zM12 18a5.25 5.25 0 01-4.242-2.121 .75.75 0 01.606-1.212c3.09-.31 6.336-.31 9.426 0a.75.75 0 01.606 1.212A5.25 5.25 0 0112 18z" />
            </svg>
            <h3 className="text-xl font-bold mb-2">Easy Invoicing</h3>
            <p className="text-gray-600 text-sm">Automate recurring invoices and save time by using pre-built templates. Get paid on time.</p>
          </div>
        </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-md min-h-[160px] flex flex-col justify-start">
              <svg className="w-10 h-10 mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-3 10.5h6m-6 3h6m-3-9v12" />
              </svg>
              <h3 className="text-xl font-bold mb-2">Manage expenses</h3>
              <p className="text-gray-600 text-sm">Snap and categorize receipts in seconds and link your bank account.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md min-h-[160px] flex flex-col justify-start">
              <svg className="w-10 h-10 mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
              </svg>
              <h3 className="text-xl font-bold mb-2">Streamline payroll</h3>
              <p className="text-gray-600 text-sm">Set up payroll and bonuses for all your employees, and never be late on salaries.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md min-h-[160px] flex flex-col justify-start">
              <svg className="w-10 h-10 mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
              <h3 className="text-xl font-bold mb-2">Complete Visibility</h3>
              <p className="text-gray-600 text-sm">Get real-time visibility into every expense and payment, with a neat dashboard.</p>
            </div>
          </div>
        
      </div>
    </section>
  );
};

export default Features;