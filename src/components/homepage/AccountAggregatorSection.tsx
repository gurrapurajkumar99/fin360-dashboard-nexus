import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Eye, TrendingUp, Bell, Database, Users, BarChart3 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const AccountAggregatorSection = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Eye, text: t('aa.feature1') },
    { icon: TrendingUp, text: t('aa.feature2') },
    { icon: BarChart3, text: t('aa.feature3') },
    { icon: Bell, text: t('aa.feature4') },
    { icon: Database, text: t('aa.feature5') }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-blue-50 to-emerald-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-gray-900">
                  {t('aa.title')}
                </h2>
                <p className="text-xl text-gray-600">
                  {t('aa.subtitle')}
                </p>
              </div>

              <div className="space-y-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mt-1">
                        <Icon className="h-3 w-3 text-emerald-600" />
                      </div>
                      <span className="text-gray-700">{feature.text}</span>
                    </div>
                  );
                })}
              </div>

              <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700">
                {t('aa.connect')}
              </Button>

              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4 text-emerald-600" />
                <span>{t('aa.trusted')}</span>
              </div>
            </div>

            {/* Right Content - Demo Visual */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-emerald-600 p-4">
                  <h3 className="text-white font-semibold text-lg">Connected Banks</h3>
                </div>
                
                <div className="p-6 space-y-4">
                  {[
                    { name: 'HDFC Bank', balance: '₹1,25,430', color: 'bg-orange-500', trend: '+2.3%' },
                    { name: 'SBI', balance: '₹67,890', color: 'bg-blue-600', trend: '+1.2%' },
                    { name: 'ICICI Bank', balance: '₹34,560', color: 'bg-red-500', trend: '-0.5%' },
                    { name: 'Axis Bank', balance: '₹89,340', color: 'bg-purple-600', trend: '+3.1%' }
                  ].map((bank, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${bank.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                          {bank.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{bank.name}</div>
                          <div className="text-sm text-gray-600">Savings Account</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{bank.balance}</div>
                        <div className={`text-sm ${bank.trend.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                          {bank.trend}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="px-6 pb-6">
                  <div className="bg-emerald-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-600">₹3,17,220</div>
                    <div className="text-sm text-gray-600">Total Balance Across Banks</div>
                  </div>
                </div>
              </div>

              {/* Security Badge */}
              <div className="absolute -top-4 -right-4 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                <Shield className="h-4 w-4" />
                <span>RBI Approved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
