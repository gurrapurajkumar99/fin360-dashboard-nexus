
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CreditCard, Brain, TrendingUp, Globe, Shield, BarChart3 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const FeaturesSection = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: CreditCard,
      title: t('features.panIntegration'),
      description: t('features.panDesc'),
      color: 'emerald',
      image: '🪪'
    },
    {
      icon: BarChart3,
      title: t('features.creditReport'),
      description: t('features.creditDesc'),
      color: 'blue',
      image: '📊'
    },
    {
      icon: Brain,
      title: t('features.aiRecommendations'),
      description: t('features.aiDesc'),
      color: 'purple',
      image: '🤖'
    },
    {
      icon: TrendingUp,
      title: t('features.healthScore'),
      description: t('features.healthDesc'),
      color: 'orange',
      image: '💹'
    },
    {
      icon: Globe,
      title: t('features.languages'),
      description: t('features.languagesDesc'),
      color: 'indigo',
      image: '🌏'
    },
    {
      icon: Shield,
      title: t('features.aggregator'),
      description: t('features.aggregatorDesc'),
      color: 'green',
      image: '🔄'
    }
  ];

  return (
    <section id="features" className="py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header with background image */}
          <div className="text-center mb-12 md:mb-16 relative">
            <div className="absolute inset-0 flex justify-center items-center opacity-10">
              <img 
                src="/lovable-uploads/0bbfed57-a476-4af0-924f-d9e6fa172447.png" 
                alt="Data analytics background" 
                className="w-64 md:w-96 h-auto"
              />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {t('features.title')}
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                {t('features.subtitle')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-4 md:p-6 text-center">
                    <div className="mb-4 md:mb-6">
                      <div className={`w-12 h-12 md:w-16 md:h-16 mx-auto rounded-2xl bg-${feature.color}-100 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`h-6 w-6 md:h-8 md:w-8 text-${feature.color}-600`} />
                      </div>
                      <div className="text-2xl md:text-4xl mb-2">{feature.image}</div>
                    </div>
                    
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2 md:mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
