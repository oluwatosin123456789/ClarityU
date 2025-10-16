import React from 'react';
import { ArrowRight, CheckCircle, Apple, Chrome } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="bg-gray-100 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Main Black Card */}
        <div className="bg-black rounded-3xl p-8 md:p-23 relative overflow-hidden">
          {/* Green Glow Effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/40 rounded-full blur-3xl"></div>
          
          {/* Decorative Squiggly Line */}
          <svg 
            className="absolute top-20 right-20 text-white opacity-50" 
            width="100" 
            height="120" 
            viewBox="0 0 100 120" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3"
          >
            <path
              d="M 50 10 Q 60 30, 50 50 Q 40 70, 50 90 Q 60 110, 50 120"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10">
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white mb-8 max-w-3xl leading-tight">
              Get early access to milestone. close your books faster and grow.
            </h2>

            {/* Button and Platform Icons on Same Line */}
            <div className="flex flex-wrap items-center gap-4 mb-16">
              {/* Button */}
              <button className="bg-lime-400 text-black px-6 py-2.5 rounded-full font-bold text-xs flex items-center gap-2 hover:bg-lime-300 transition-colors">
                TRY IT ON BROWSER
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Platform Icons */}
              <div className="flex items-center gap-4 text-gray-400">
                <div className="flex flex-col items-center gap-0.5">
                  <Apple className="w-5 h-5" />
                  <span className="text-[10px]">macOS</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
                  </svg>
                  <span className="text-[10px]">WINDOWS</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.03 3.021-.718 1.051-1.945 2.23-1.945 4.596 0 1.224.403 2.326 1.04 3.178v.005c-.93.086-1.793.46-2.316 1.104-.6.743-.923 1.678-.923 2.677 0 2.018 1.643 3.666 3.667 3.666 2.018 0 3.666-1.648 3.666-3.666 0-.999-.323-1.934-.922-2.677-.524-.644-1.387-1.018-2.316-1.104v-.005c.637-.852 1.04-1.954 1.04-3.178 0-1.784-.84-2.938-1.455-3.873-.603-.92-.903-1.578-.848-2.538.054-1.002.164-2.077.675-2.962.511-.886 1.39-1.455 2.44-1.455.155 0 .315.008.48.021 1.226.098 2.252.816 2.81 1.936.558 1.119.735 2.524.388 3.847-.347 1.324-1.147 2.484-2.25 3.268-.726.517-1.25 1.246-1.5 2.054h5.334c-.25-.808-.774-1.537-1.5-2.054-1.103-.784-1.903-1.944-2.25-3.268-.347-1.323-.17-2.728.388-3.847.558-1.12 1.584-1.838 2.81-1.936.165-.013.325-.021.48-.021 1.05 0 1.929.569 2.44 1.455.511.885.621 1.96.675 2.962.055.96-.245 1.618-.848 2.538-.615.935-1.455 2.089-1.455 3.873 0 1.224.403 2.326 1.04 3.178v.005c-.93.086-1.793.46-2.316 1.104-.6.743-.923 1.678-.923 2.677 0 2.018 1.643 3.666 3.667 3.666 2.018 0 3.666-1.648 3.666-3.666 0-.999-.323-1.934-.922-2.677-.524-.644-1.387-1.018-2.316-1.104v-.005c.637-.852 1.04-1.954 1.04-3.178 0-2.366-1.227-3.545-1.945-4.596-.73-1.068-.954-1.929-1.03-3.021-.065-1.491 1.056-5.965-3.17-6.298-.165-.013-.325-.021-.48-.021z"/>
                  </svg>
                  <span className="text-[10px]">LINUX</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <Chrome className="w-5 h-5" />
                  <span className="text-[10px]">CHROME</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 24C5.373 24 0 18.627 0 12S5.373 0 12 0s12 5.373 12 12-5.373 12-12 12zm0-1.5c5.799 0 10.5-4.701 10.5-10.5S17.799 1.5 12 1.5 1.5 6.201 1.5 12 6.201 22.5 12 22.5zM12 3.75L9.879 9.879 3.75 12l6.129 2.121L12 20.25l2.121-6.129L20.25 12l-6.129-2.121L12 3.75z"/>
                  </svg>
                  <span className="text-[10px]">SAFARI</span>
                </div>
                <div className="flex flex-col items-center gap-0.5">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.824 7.287c.008 0 .004 0 0 0zm-2.8-1.4c.006 0 .003 0 0 0zm16.754 2.161c-.505-.356-3.188-2.225-3.188-2.225l-.002-.001c-.285-.2-.59-.362-.9-.488-.401-.164-.82-.242-1.24-.242-.474 0-.949.096-1.399.285l-3.813 2.287c-.75.45-1.25 1.263-1.25 2.163v9.001c0 .675.375 1.275.938 1.588.563.312 1.262.312 1.825 0l3.813-2.287c.75-.45 1.25-1.263 1.25-2.163v-3.451l3.188-1.913c.75-.45 1.25-1.263 1.25-2.163 0-.638-.312-1.237-.75-1.588z"/>
                  </svg>
                  <span className="text-[10px]">FIREFOX</span>
                </div>
              </div>
            </div>

            {/* Feature Pills - Inside card, near bottom */}
            <div className="flex flex-wrap gap-3">
              <div className="bg-neutral-800 text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg">
                <CheckCircle className="w-4 h-4" />
                <span className="text-xs font-medium">Fraud protection, zero liability.</span>
              </div>
              <div className="bg-neutral-800 text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg">
                <CheckCircle className="w-4 h-4" />
                <span className="text-xs font-medium">No personal guarantee</span>
              </div>
              <div className="bg-neutral-800 text-white px-5 py-2.5 rounded-full flex items-center gap-2 shadow-lg">
                <CheckCircle className="w-4 h-4" />
                <span className="text-xs font-medium">Cards for your whole</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;