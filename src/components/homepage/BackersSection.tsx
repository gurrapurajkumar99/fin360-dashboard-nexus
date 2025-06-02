
import React from 'react';

export const BackersSection = () => {
  const backers = [
    { name: 'Sequoia Capital', logo: '🚀' },
    { name: 'Accel Partners', logo: '⚡' },
    { name: 'Matrix Partners', logo: '🔷' }
  ];

  const banks = [
    { name: 'HDFC Bank', logo: '🏦' },
    { name: 'ICICI Bank', logo: '🏛️' },
    { name: 'SBI', logo: '🏢' },
    { name: 'Axis Bank', logo: '🏪' },
    { name: 'Kotak Bank', logo: '🏬' },
    { name: 'RBI', logo: '🏛️' }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg text-gray-600 mb-8">
            Backed by India's leading venture capital firms and financial institutions
          </p>
          
          <div className="grid grid-cols-3 gap-8 mb-12">
            {backers.map((backer, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div className="text-4xl">{backer.logo}</div>
                <span className="text-gray-700 font-medium">{backer.name}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {banks.map((bank, index) => (
              <div key={index} className="flex flex-col items-center space-y-2 opacity-60 hover:opacity-100 transition-opacity">
                <div className="text-2xl">{bank.logo}</div>
                <span className="text-sm text-gray-600">{bank.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
