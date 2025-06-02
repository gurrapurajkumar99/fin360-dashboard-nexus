
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const CTASection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-r from-emerald-600 to-blue-600">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              {t('cta.ready')}
            </h2>
            <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
              {t('cta.subtitle')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
              <Download className="mr-2 h-5 w-5" />
              Download App
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4 text-lg font-semibold">
              <Users className="mr-2 h-5 w-5" />
              {t('cta.createAccount')}
            </Button>
          </div>

          <div className="mt-8 flex items-center justify-center space-x-2 text-emerald-100">
            <Users className="h-5 w-5" />
            <span>{t('cta.title')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
