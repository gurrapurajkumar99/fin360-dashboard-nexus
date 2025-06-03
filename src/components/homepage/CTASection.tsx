
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, Users } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const CTASection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-emerald-600 to-blue-600 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="/lovable-uploads/fb9955ad-f209-4817-8838-3dc38ae4d230.png" 
          alt="Digital banking background" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-4 md:space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              {t('cta.ready')}
            </h2>
            <p className="text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto">
              {t('cta.subtitle')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6 md:mt-8">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold">
              <Download className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Download App
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold">
              <Users className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              {t('cta.createAccount')}
            </Button>
          </div>

          <div className="mt-6 md:mt-8 flex items-center justify-center space-x-2 text-emerald-100">
            <Users className="h-4 w-4 md:h-5 md:w-5" />
            <span className="text-sm md:text-base">{t('cta.title')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
