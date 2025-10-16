import React from "react";

const WhyClarityU: React.FC = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Why ClarityU</h2>
        <p className="text-gray-600 mb-12 leading-relaxed">
          Most finance and accounting platforms work against you, <br /> not for
          you. Shift to the finance software that actually <br /> does what it
          claims.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_auto_1.5fr] gap-8 items-center">
          {/* Left card */}
          <div className="bg-white rounded-2xl shadow-md p-8 text-left border border-gray-100">
            <h3 className="text-xl font-bold mb-2">ClarityU</h3>
            <p className="uppercase text-gray-500 text-sm mb-6">
              Features Included:
            </p>
            <ul className="space-y-3 text-gray-700">
              {[
                "No hidden fees. No surprises.",
                "Manage taxes automatically",
                "Supports 190+ countries",
                "Provides 24/7 live support",
                "Integrates seamlessly with Stripe",
                "Works with the real exchange rate",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 text-xl mr-2">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* VS circle */}
          <div className="flex justify-center items-center">
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white font-bold text-xl w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
              VS
            </div>
          </div>

          {/* Right card */}
          <div className="bg-white rounded-2xl shadow-md p-8 text-left border border-gray-100">
            <h3 className="text-xl font-bold mb-2">Other Softwares</h3>
            <p className="uppercase text-gray-500 text-sm mb-6">
              Features Not Included:
            </p>
            <ul className="space-y-3 text-gray-700">
              {[
                "Complicated fee structure",
                "Need a lot of manual tax management",
                "Support 50–100 countries",
                "Have poor support and weekends off",
                "Have spotty integrations",
                "Use unfair, higher exchange rates",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-red-500 text-xl mr-2">✗</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyClarityU;
