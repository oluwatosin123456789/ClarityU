import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Integration {
  name: string;
  icon: string;
  bgColor: string;
}

const Integrations: React.FC = () => {
  const integrations: Integration[] = [
    {
      name: 'Dropbox',
      icon: 'https://images.seeklogo.com/logo-png/26/1/dropbox-flat-logo-png_seeklogo-269698.png',
      bgColor: 'bg-blue-700'
    },
    {
      name: 'Shopify',
      icon: 'https://images.seeklogo.com/logo-png/26/1/shopify-logo-png_seeklogo-267188.png',
      bgColor: 'bg-green-600'
    },
    {
      name: 'Hubspot',
      icon: 'https://images.seeklogo.com/logo-png/45/1/hubspot-logo-png_seeklogo-451344.png',
      bgColor: 'bg-orange-500'
    },
    {
      name: 'Slack',
      icon: 'https://images.seeklogo.com/logo-png/35/1/slack-technologies-logo-png_seeklogo-354122.png',
      bgColor: 'bg-purple-700'
    },
    {
      name: 'Intercom',
      icon: 'https://images.seeklogo.com/logo-png/32/1/intercom-logo-png_seeklogo-326137.png',
      bgColor: 'bg-blue-600'
    },
    {
      name: 'Zapier',
      icon: 'https://images.seeklogo.com/logo-png/34/1/zapier-logo-png_seeklogo-340605.png',
      bgColor: 'bg-orange-600'
    },
    {
      name: 'Kickstarter',
      icon: 'https://images.seeklogo.com/logo-png/26/1/kickstarter-logo-png_seeklogo-261242.png',
      bgColor: 'bg-green-500'
    },
    {
      name: 'Mailchimp',
      icon: 'https://images.seeklogo.com/logo-png/37/1/mailchimp-logo-png_seeklogo-370271.png',
      bgColor: 'bg-yellow-400'
    }
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 md:mb-16 gap-6">
          <h2 className="text-4xl md:text-5xl font-bold text-black max-w-xl leading-tight">
            Works with all your favorite tools
          </h2>
          <button className="bg-black text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-gray-900 transition-colors">
            ALL INTEGRATIONS
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {integrations.map((integration) => (
            <div
              key={integration.name}
              className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              
              <img
                src={integration.icon}
                alt={integration.name}
                className="w-20 h-20 rounded-full object-cover mb-4"
              />
              
              <p className="text-black font-bold text-lg">{integration.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Integrations;