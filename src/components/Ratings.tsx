import React, { useState } from 'react';

const Ratings: React.FC = () => {
  const [hoveredStars1, setHoveredStars1] = useState(0);
  const [hoveredStars2, setHoveredStars2] = useState(0);
  const [hoveredStars3, setHoveredStars3] = useState(0);

  const StarRating = ({ 
    rating, 
    hoveredStars, 
    setHoveredStars 
  }: { 
    rating: number; 
    hoveredStars: number; 
    setHoveredStars: (val: number) => void;
  }) => {
    return (
      <div className="flex flex-row-reverse justify-center mb-2">
        {[5, 4, 3, 2, 1].map((star) => (
          <svg
            key={star}
            onMouseEnter={() => setHoveredStars(star)}
            onMouseLeave={() => setHoveredStars(0)}
            className={`w-6 h-6 mx-1 cursor-pointer transition-colors ${
              star <= (hoveredStars || rating)
                ? 'fill-yellow-400'
                : 'fill-yellow-100'
            }`}
            viewBox="0 0 20 20"
          >
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-black mb-8">
          Customers have consistently rated Milestone 4.9/5
        </h2>

        <div className="flex justify-center flex-wrap gap-6 mb-8">
          <div className="text-center">
            <StarRating rating={5} hoveredStars={hoveredStars1} setHoveredStars={setHoveredStars1} />
            <p className="text-gray-600 italic">"The interface is excellent!"</p>
          </div>
          
          <div className="text-center">
            <StarRating rating={5} hoveredStars={hoveredStars2} setHoveredStars={setHoveredStars2} />
            <p className="text-gray-600 italic">"Improvements every release."</p>
          </div>
          
          <div className="text-center">
            <StarRating rating={5} hoveredStars={hoveredStars3} setHoveredStars={setHoveredStars3} />
            <p className="text-gray-600 italic">"It's my main workflow now."</p>
          </div>
        </div>

        <div className="flex justify-center items-center flex-wrap gap-16">
        <img
              src="https://images.seeklogo.com/logo-png/34/1/capterra-logo-png_seeklogo-346445.png"
              alt="Capterra"
              className="h-24 w-[150px] object-contain opacity-90 hover:opacity-100 transition"
            />
          <img
            src="https://images.seeklogo.com/logo-png/40/1/g2-logo-png_seeklogo-407782.png"
            alt="G2"
            className="h-12 w-auto object-contain opacity-90 hover:opacity-100 transition"
          />
          <img
            src="https://cdn.worldvectorlogo.com/logos/trustpilot-1.svg"
            alt="Trustpilot"
            className="h-12 w-auto object-contain opacity-90 hover:opacity-100 transition"
          />
        </div>
      </div>
    </section>
  );
};

export default Ratings;