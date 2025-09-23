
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
    <section className="relative py-20 overflow-hidden bg-gradient-subtle">
      <div className="container mx-auto px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-6 px-6 py-3 bg-gradient-primary text-white shadow-glow animate-pulse">
              {String(t('hero.tagline'))}
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6 leading-tight">
              {String(t('hero.title'))}
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              {String(t('hero.subtitle'))}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                variant="premium"
                onClick={() => navigate('/register')}
              >
                {String(t('hero.cta.beta'))}
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="glass"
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

          {/* Enhanced Visual Elements */}
          <div className="relative mb-12">
            <div className="absolute inset-0 bg-gradient-primary opacity-10 blur-3xl rounded-full transform rotate-12"></div>
            <div className="relative bg-glass backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-elegant">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl shadow-glow mb-4">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold gradient-text mb-3">Revolutionary Financial Platform</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">Experience the future of personal finance with AI-powered insights, seamless account aggregation, and multilingual support designed for modern India.</p>
              </div>
            </div>
          </div>

          {/* Enhanced Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-glass backdrop-blur-lg rounded-2xl border border-white/20 shadow-elegant hover:shadow-glow transition-all duration-500">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">
                {String(t('hero.stats.users'))}
              </div>
              <div className="text-muted-foreground font-medium">{String(t('hero.stats.usersLabel'))}</div>
            </div>
            <div className="text-center p-8 bg-glass backdrop-blur-lg rounded-2xl border border-white/20 shadow-elegant hover:shadow-glow transition-all duration-500">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">
                {String(t('hero.stats.market'))}
              </div>
              <div className="text-muted-foreground font-medium">{String(t('hero.stats.marketLabel'))}</div>
            </div>
            <div className="text-center p-8 bg-glass backdrop-blur-lg rounded-2xl border border-white/20 shadow-elegant hover:shadow-glow transition-all duration-500">
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-3">
                {String(t('hero.stats.languages'))}
              </div>
              <div className="text-muted-foreground font-medium">{String(t('hero.stats.languagesLabel'))}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
