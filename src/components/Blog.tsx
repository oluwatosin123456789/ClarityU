import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Blog: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Recent blog</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Featured Blog Image */}
          <div className="w-full">
            <img
              src="https://i.pinimg.com/1200x/83/7b/40/837b4035e6451aecefbf9a4efd8ee576.jpg"
              alt="Featured blog"
              className="w-full h-[550px] object-cover rounded-3xl"
            />
          </div>

          {/* Right Side - Content and Small Cards */}
          <div className="flex flex-col gap-8">
            {/* Top Content Area */}
            <div className="flex flex-col gap-4">
              {/* Badge and Read Time */}
              <div className="flex items-center gap-3">
                <span className="bg-yellow-400 text-black text-sm font-bold px-4 py-1 rounded-full">
                  BUSINESS
                </span>
                <span className="text-gray-600 text-sm font-medium">• 8 MIN READ</span>
              </div>

              {/* Heading */}
              <h3 className="text-3xl md:text-4xl font-bold text-black leading-tight">
                The worst advice we've ever heard about web design
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-lg leading-relaxed">
                Leverage agile frameworks to provide a robust synopsis for high level overviews. Iterative approaches to corporate strategy foster collaborative thinking overpass is important
              </p>

              {/* Read More Button */}
              <button className="bg-black text-white w-fit px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-gray-900 transition-colors mt-2">
                <ArrowUpRight className="w-5 h-5" />
                READ MORE
              </button>
            </div>

            {/* Bottom - Three Small Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1 - Black Background */}
              <div className="bg-black rounded-2xl p-4 flex flex-col gap-3">
                <img
                  src="https://i.pinimg.com/1200x/83/7b/40/837b4035e6451aecefbf9a4efd8ee576.jpg"
                  alt="Blog thumbnail"
                  className="w-full h-24 object-cover rounded-lg"
                />
                <div>
                  <p className="text-white text-xs font-medium mb-2">• 8 MIN READ</p>
                  <h4 className="text-white font-bold text-sm leading-tight">
                    The worst advice we've ever heard about web design
                  </h4>
                </div>
              </div>

              {/* Card 2 - White Background */}
              <div className="bg-white rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                <img
                  src="https://i.pinimg.com/1200x/bd/3f/e7/bd3fe7f1f083633030d63e915894844d.jpg"
                  alt="Blog thumbnail"
                  className="w-full h-24 object-cover rounded-lg"
                />
                <div>
                  <p className="text-gray-600 text-xs font-medium mb-2">• 8 MIN READ</p>
                  <h4 className="text-black font-bold text-sm leading-tight">
                    The History of web Design
                  </h4>
                </div>
              </div>

              {/* Card 3 - White Background */}
              <div className="bg-white rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                <img
                  src="https://i.pinimg.com/736x/c3/bd/6d/c3bd6d08140a03cde603edf9c2a65e0e.jpg"
                  alt="Blog thumbnail"
                  className="w-full h-24 object-cover rounded-lg"
                />
                <div>
                  <p className="text-gray-600 text-xs font-medium mb-2">• 8 MIN READ</p>
                  <h4 className="text-black font-bold text-sm leading-tight">
                    10 Things nobody told ou about being a web Designer
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;