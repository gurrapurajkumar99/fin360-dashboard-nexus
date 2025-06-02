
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
      title: t('products.creditCards'),
      description: t('products.creditCardsDesc'),
      color: 'blue',
      image: '💳'
    },
    {
      icon: Home,
      title: t('products.loans'),
      description: t('products.loansDesc'),
      color: 'emerald',
      image: '🏠'
    },
    {
      icon: Shield,
      title: t('products.insurance'),
      description: t('products.insuranceDesc'),
      color: 'purple',
      image: '🛡️'
    },
    {
      icon: TrendingUp,
      title: t('products.investments'),
      description: t('products.investmentsDesc'),
      color: 'orange',
      image: '📈'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('products.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('products.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product, index) => {
              const Icon = product.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                  <CardContent className="p-6 text-center">
                    <div className="mb-6">
                      <div className={`w-16 h-16 mx-auto rounded-2xl bg-${product.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`h-8 w-8 text-${product.color}-600`} />
                      </div>
                      <div className="text-4xl mb-2">{product.image}</div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                      {product.description}
                    </p>
                    
                    <Button variant="outline" size="sm" className="group-hover:bg-emerald-50 group-hover:border-emerald-500 group-hover:text-emerald-600 transition-colors">
                      {t('products.viewRecommendations')}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
