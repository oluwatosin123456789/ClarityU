import React from 'react';
import { Star, Play } from 'lucide-react';

const Customers: React.FC = () => {
  return (
    <div className="py-16 md:py-24 bg-black flex items-center justify-center p-4 relative overflow-hidden">
      
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-emerald-500/30 via-emerald-500/10 to-transparent"></div>
      
      <div className="max-w-5xl w-full relative z-10">
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
          Our customers
        </h2>
        
        
        <div className="bg-neutral-800 rounded-2xl p-8 md:p-10 mb-12 shadow-xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            <div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                ))}
              </div>
              
              
              <p className="text-white text-lg mb-6 leading-relaxed">
                "Milestone helps me keep a clean, organized ledger that I can access anywhere.{' '}
                <span className="text-neutral-400">
                  The UI is so intuitive that anyone can use it, without any knowledge on the system. I also love the financial reports!
                </span>
              </p>
              
              
              <div>
                <p className="text-white font-semibold text-base">Wade Warren</p>
                <p className="text-neutral-400 text-sm">Founder & CEO, Thunder</p>
              </div>
            </div>
            
            
            <div className="relative group cursor-pointer">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-700">
                
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
                  alt="Customer testimonial video"
                  className="w-full h-full object-cover"
                />
                
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-lime-400 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-200">
                    <Play className="w-8 h-8 text-black fill-black ml-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          <div className="text-white font-bold text-xl opacity-60 hover:opacity-100 transition-opacity">
            dulalix
          </div>
          <div className="text-neutral-500 font-semibold text-xl flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <div className="flex">
              <div className="w-3 h-3 bg-neutral-500 rounded-full"></div>
              <div className="w-3 h-3 bg-neutral-500 rounded-full -ml-1"></div>
            </div>
            Poppers
          </div>
          <div className="text-neutral-500 font-bold text-xl tracking-wide opacity-60 hover:opacity-100 transition-opacity">
            MAYABI
          </div>
          <div className="text-neutral-500 font-semibold text-xl flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <div className="w-4 h-4 bg-neutral-500 rounded-sm"></div>
            Pritom
          </div>
        </div>
      </div>
    </div>
  );
};

export default Customers;