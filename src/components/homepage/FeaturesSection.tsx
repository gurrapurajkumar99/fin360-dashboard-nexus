
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard, 
  FileText, 
  Brain, 
  Heart, 
  Globe2, 
  BarChart3 
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const FeaturesSection = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: CreditCard,
      title: t('features.panIntegration.title'),
      description: t('features.panIntegration.desc'),
      iconWrapper: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      icon: FileText,
      title: t('features.creditReport.title'),
      description: t('features.creditReport.desc'),
      iconWrapper: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      icon: Brain,
      title: t('features.aiRecommendations.title'),
      description: t('features.aiRecommendations.desc'),
      iconWrapper: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      icon: Heart,
      title: t('features.healthScore.title'),
      description: t('features.healthScore.desc'),
      iconWrapper: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      icon: Globe2,
      title: t('features.languageSupport.title'),
      description: t('features.languageSupport.desc'),
      iconWrapper: 'bg-indigo-100',
      iconColor: 'text-indigo-600'
    },
    {
      icon: BarChart3,
      title: t('features.investmentAggregator.title'),
      description: t('features.investmentAggregator.desc'),
      iconWrapper: 'bg-teal-100',
      iconColor: 'text-teal-600'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-2 bg-blue-100 text-blue-800">
              Financial tracking and analysis
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('features.title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('features.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                      <Icon className={`h-6 w-6 text-${feature.color}-600`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                      {String(feature.title)}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {String(feature.description)}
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
