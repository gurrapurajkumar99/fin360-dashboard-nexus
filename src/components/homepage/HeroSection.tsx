
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronRight, TrendingUp, Users, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';

export const HeroSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-6 px-4 py-2 bg-orange-100 text-orange-800 text-sm font-medium">
              {String(t('hero.tagline'))}
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {String(t('hero.title'))}
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              {String(t('hero.subtitle'))}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-orange-500 to-green-600 text-white hover:from-orange-600 hover:to-green-700 px-8 py-3 text-lg"
                onClick={() => navigate('/register')}
              >
                {String(t('hero.cta.beta'))}
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-gray-300 px-8 py-3 text-lg hover:bg-gray-50"
              >
                {String(t('hero.cta.explore'))}
              </Button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600 mb-16">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                {String(t('hero.security'))}
              </span>
            </div>
          </div>

          {/* Founder Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-200 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <img 
                  src="/lovable-uploads/c2748477-6c90-4e22-b7c0-3569eed06a6f.png" 
                  alt={String(t('hero.founder'))}
                  className="w-32 h-32 rounded-2xl shadow-lg object-cover"
                />
                <div className="absolute -bottom-2 -right-2 bg-orange-500 text-white p-2 rounded-xl">
                  <Users className="h-4 w-4" />
                </div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{String(t('hero.founder'))}</h3>
                <p className="text-orange-600 font-semibold mb-3">{String(t('hero.founderTitle'))}</p>
                <p className="text-gray-600">{String(t('hero.founderDesc'))}</p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white/60 rounded-xl backdrop-blur-sm">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                {String(t('hero.stats.users'))}
              </div>
              <div className="text-gray-600 font-medium">{String(t('hero.stats.usersLabel'))}</div>
            </div>
            <div className="text-center p-6 bg-white/60 rounded-xl backdrop-blur-sm">
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                {String(t('hero.stats.market'))}
              </div>
              <div className="text-gray-600 font-medium">{String(t('hero.stats.marketLabel'))}</div>
            </div>
            <div className="text-center p-6 bg-white/60 rounded-xl backdrop-blur-sm">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {String(t('hero.stats.languages'))}
              </div>
              <div className="text-gray-600 font-medium">{String(t('hero.stats.languagesLabel'))}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
