
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';

export const TeamSection = () => {
  const { t } = useLanguage();

  const team = [
    {
      name: 'Rajesh Sharma',
      role: 'Founder & CEO',
      description: 'Former VP at HDFC Bank with 15+ years of experience in financial technology and banking operations.',
      avatar: '👨‍💼',
      background: 'bg-blue-100'
    },
    {
      name: 'Priya Mehta',
      role: 'Co-Founder & CTO',
      description: 'Ex-Google engineer with expertise in building secure financial applications and data analytics platforms.',
      avatar: '👩‍💻',
      background: 'bg-emerald-100'
    },
    {
      name: 'Vikram Patel',
      role: 'Chief Financial Officer',
      description: 'Chartered Accountant with experience at EY and previously led financial operations at PayTM.',
      avatar: '👨‍💼',
      background: 'bg-purple-100'
    },
    {
      name: 'Ananya Singh',
      role: 'Head of Product',
      description: 'Product leader with experience at Flipkart and Razorpay, focused on creating intuitive financial interfaces.',
      avatar: '👩‍💼',
      background: 'bg-orange-100'
    }
  ];

  return (
    <section id="team" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('team.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              {t('team.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center">
                <CardContent className="p-6">
                  <div className={`w-24 h-24 mx-auto rounded-full ${member.background} flex items-center justify-center mb-4`}>
                    <span className="text-4xl">{member.avatar}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <div className="text-emerald-600 font-medium mb-4">
                    {member.role}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
