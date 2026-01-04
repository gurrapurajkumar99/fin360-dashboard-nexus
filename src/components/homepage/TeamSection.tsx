
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const TeamSection = () => {
  const { t } = useLanguage();

  const founders = [
    {
      name: "Akshay Patel M",
      role: "Co-Founder",
      image: "/lovable-uploads/akshay-patel.png",
      description: "Passionate about revolutionizing financial technology and making financial services accessible to everyone across India.",
      vision: "Building a future where financial management is simple, transparent, and empowering for all.",
      email: "akshay@fin360.in",
      linkedin: "https://www.linkedin.com/in/akshaypatelm"
    },
    {
      name: "Raj Kumar",
      role: "Co-Founder",
      image: "/lovable-uploads/c2748477-6c90-4e22-b7c0-3569eed06a6f.png",
      description: "Dedicated to creating innovative solutions that simplify personal finance management for millions of Indians.",
      vision: "Empowering every Indian with the tools to achieve financial freedom and security.",
      email: "rajkumar@fin360.in",
      linkedin: "https://www.linkedin.com/in/rajkumargurrapu"
    }
  ];

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50" id="team">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
              Meet the Founders
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              {t('team.subtitle')}
            </p>
          </div>

          {/* Founders Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {founders.map((founder, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 bg-white">
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="mb-6">
                    <img 
                      src={founder.image}
                      alt={`${founder.name} - ${founder.role}`} 
                      className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto object-cover object-top border-4 border-emerald-500 shadow-lg"
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                    {founder.name}
                  </h3>
                  <p className="text-emerald-600 font-semibold mb-4 text-base md:text-lg">
                    {founder.role}
                  </p>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                    {founder.description}
                  </p>
                  
                  {/* Vision Statement */}
                  <div className="bg-emerald-50 rounded-lg p-4 mb-6">
                    <p className="text-emerald-800 text-sm md:text-base font-medium italic">
                      "{founder.vision}"
                    </p>
                  </div>

                  {/* Contact Links */}
                  <div className="flex justify-center space-x-4">
                    <a 
                      href={`mailto:${founder.email}`} 
                      className="p-2 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors"
                      title="Email"
                    >
                      <Mail className="h-5 w-5" />
                    </a>
                    <a 
                      href={founder.linkedin} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
                      title="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full">
              <span className="text-sm md:text-base font-medium">
                {t('team.buildingFuture')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
