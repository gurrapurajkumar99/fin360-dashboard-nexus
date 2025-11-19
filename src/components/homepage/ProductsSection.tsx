
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, Home, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ProductsSection = () => {
  const { t } = useLanguage();

  const products = [
    {
      icon: CreditCard,
      title: t('products.creditCards.title'),
      description: t('products.creditCards.desc'),
      color: 'blue',
      image: '💳'
    },
    {
      icon: Home,
      title: t('products.loans.title'),
      description: t('products.loans.desc'),
      color: 'emerald',
      image: '🏠'
    },
    {
      icon: Shield,
      title: t('products.insurance.title'),
      description: t('products.insurance.desc'),
      color: 'purple',
      image: '🛡️'
    },
    {
      icon: TrendingUp,
      title: t('products.investments.title'),
      description: t('products.investments.desc'),
      color: 'orange',
      image: '📈'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('products.title')}
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {t('products.subtitle')}
            </p>
          </div>

          {/* Featured Image Section */}
          <div className="mb-12 md:mb-16 flex justify-center">
            <div className="relative">
              <img 
                src="/lovable-uploads/94895880-586c-43fd-8af7-d290e7f6cc95.png" 
                alt="Financial management dashboard" 
                className="w-full max-w-2xl h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-4 md:p-6 text-center">
                    <div className="mb-4 md:mb-6">
                      <div className={`w-12 h-12 md:w-16 md:h-16 mx-auto rounded-2xl bg-${product.color}-100 flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`h-6 w-6 md:h-8 md:w-8 text-${product.color}-600`} />
                      </div>
                      <div className="text-2xl md:text-4xl mb-2">{product.image}</div>
                    </div>
                    
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-2 md:mb-3">
                      {product.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-600 mb-4 md:mb-6 leading-relaxed">
                      {product.description}
                    </p>
                    
                    <Button variant="outline" size="sm" className="w-full group-hover:bg-emerald-50 group-hover:border-emerald-500 group-hover:text-emerald-600 transition-colors text-xs md:text-sm">
                      {t('products.viewRecommendations')}
                      <ArrowRight className="ml-2 h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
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
