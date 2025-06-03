
import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Download, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <div className="space-y-4 md:space-y-6">
                <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {t('hero.title')}
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  {t('hero.subtitle')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg">
                  <Download className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  {t('hero.downloadApp')}
                </Button>
                <Button size="lg" variant="outline" className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg">
                  <Play className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  {t('hero.learnMore')}
                </Button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-emerald-600" />
                <span>{t('hero.security')}</span>
              </div>
            </div>

            {/* Right Content - Enhanced with uploaded image */}
            <div className="relative order-1 lg:order-2">
              {/* Main Image - Financial tracking illustration */}
              <div className="relative mb-6">
                <img 
                  src="/lovable-uploads/a925d7ab-163a-4143-95f2-bc79b0ebaeac.png" 
                  alt="Financial tracking and analysis dashboard" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>

              {/* Mobile Payment Image */}
              <div className="absolute -top-4 -right-4 w-24 md:w-32 h-auto">
                <img 
                  src="/lovable-uploads/e40ab587-5b2a-48ac-a23a-89d1257cde9a.png" 
                  alt="Mobile payment interface" 
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>

              {/* Financial Analytics Image */}
              <div className="absolute -bottom-6 -left-6 w-32 md:w-40 h-auto">
                <img 
                  src="/lovable-uploads/94025410-d609-4cc3-94b2-0661319f48f5.png" 
                  alt="Financial analytics and charts" 
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 bg-emerald-500 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                850 Credit Score
              </div>
              <div className="absolute -bottom-2 -left-2 bg-blue-500 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                ₹2.5L Available Limit
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
