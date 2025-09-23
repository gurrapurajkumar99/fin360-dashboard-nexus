
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Globe, Users, Heart } from 'lucide-react';
import { useLanguage, languages } from '@/contexts/LanguageContext';

export const MultilingualSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium w-fit mx-auto mb-6">
              <Globe className="h-4 w-4" />
              {t('multilingual.title')}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('multilingual.subtitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('multilingual.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left side - Image */}
            <div className="relative">
              <img 
                src="/lovable-uploads/c012ecfa-5fe9-4947-9691-f0ab99177ac3.png" 
                alt="Multilingual Support - Welcome to Finance 360 in Multiple Languages" 
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-glass backdrop-blur-lg p-4 rounded-xl border border-white/20 shadow-elegant">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-semibold gradient-text">All Indians</span>
                </div>
                <p className="text-sm text-muted-foreground">Can access in their language</p>
              </div>
            </div>

            {/* Right side - Language grid and features */}
            <div className="space-y-6">
              <Card className="bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Heart className="h-5 w-5 text-red-500" />
                    {t('multilingual.supportedLanguages')}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {languages.map((lang) => (
                      <Badge 
                        key={lang.code} 
                        variant="outline" 
                        className="justify-center py-2 text-sm font-medium hover:bg-emerald-50 hover:border-emerald-500 transition-colors"
                      >
                        {lang.nativeName}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white/60 rounded-lg">
                  <div className="text-2xl font-bold text-emerald-600">10+</div>
                  <div className="text-sm text-gray-600">Languages</div>
                </div>
                <div className="text-center p-4 bg-glass backdrop-blur-lg rounded-lg border border-white/20">
                  <div className="text-2xl font-bold gradient-text">∞</div>
                  <div className="text-sm text-muted-foreground">Limitless Reach</div>
                </div>
                <div className="text-center p-4 bg-white/60 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">100%</div>
                  <div className="text-sm text-gray-600">Coverage</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                  <p className="text-gray-700">Real-time language switching without page reload</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                  <p className="text-gray-700">Culturally appropriate financial terminology</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                  <p className="text-gray-700">Complete dashboard and feature translation</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                  <p className="text-gray-700">Language preference saved for future visits</p>
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700">
                <Globe className="mr-2 h-4 w-4" />
                Experience in Your Language
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
