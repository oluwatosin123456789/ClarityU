import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 right-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-black">O ClarityU</div>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#" className="text-gray-600 hover:text-black">Home</a>
            <a href="#" className="text-gray-600 hover:text-black">Pricing</a>
            <a href="#" className="text-gray-600 hover:text-black">Integrations</a>
            <a href="#" className="text-gray-600 hover:text-black">Blog</a>
            <a href="#" className="text-gray-600 hover:text-black">Contact</a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-gray-600 hover:text-black">Cart (0)</a>
            <a href="#" className="text-gray-600 hover:text-black">Login</a>
            <a href="#" className="bg-black text-white px-4 py-2 rounded-3xl">Sign up</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;