
import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Download, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {t('hero.title')}
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {t('hero.subtitle')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700 px-8 py-4 text-lg">
                  <Download className="mr-2 h-5 w-5" />
                  {t('hero.downloadApp')}
                </Button>
                <Button size="lg" variant="outline" className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-8 py-4 text-lg">
                  <Play className="mr-2 h-5 w-5" />
                  {t('hero.learnMore')}
                </Button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-emerald-600" />
                <span>{t('hero.security')}</span>
              </div>
            </div>

            {/* Right Content - Dashboard Preview */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-emerald-500 to-blue-600 h-12 flex items-center justify-center">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                    <div className="w-3 h-3 bg-white/30 rounded-full"></div>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Financial Overview</h3>
                    <div className="w-12 h-6 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-full"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-emerald-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-emerald-600">₹12.5L</div>
                      <div className="text-sm text-gray-600">Total Assets</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">₹3.2L</div>
                      <div className="text-sm text-gray-600">Investments</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-orange-500 rounded-full"></div>
                        <div>
                          <div className="font-medium text-gray-900">HDFC Bank</div>
                          <div className="text-sm text-gray-600">Savings Account</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">₹45,230</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-red-500 rounded-full"></div>
                        <div>
                          <div className="font-medium text-gray-900">SBI Mutual Fund</div>
                          <div className="text-sm text-gray-600">Equity Fund</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">₹1,25,000</div>
                        <div className="text-sm text-emerald-600">+12.5%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                850 Credit Score
              </div>
              <div className="absolute -bottom-4 -left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                ₹2.5L Available Limit
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
