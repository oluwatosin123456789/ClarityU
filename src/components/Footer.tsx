import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-black rounded-full"></div>
              <h3 className="text-2xl font-bold text-black">ClarityU</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Faster payments, Expense reports done right. Budgeting made easy.
            </p>
            
            {/* Social Media */}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-3">SOCIAL MEDIA</p>
              <div className="flex gap-4">
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-black hover:text-gray-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Pages */}
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-6">PAGES</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  Home page
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  Integration
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 - Utility Pages */}
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-6">UTILITY PAGES</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  Style guide
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  Log in
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  Register
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-700 hover:text-black transition-colors">
                  404 not found
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div>
            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-6">
              SUBSCRIBE TO OUR NEWSLETTER
            </h4>
            <p className="text-sm text-gray-600 mb-4">*Only valuable resource no bullshit</p>
            
            {/* Email Input with Button */}
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your e-mail"
                className="w-full px-4 py-3 pr-14 bg-white border border-gray-300 rounded-full focus:outline-none focus:border-gray-400 transition-colors"
              />
              <button className="absolute right-1 top-1 bottom-1 bg-black text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-800 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
          <p className="text-sm text-gray-600">© All rights reserved by ClarityU.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;