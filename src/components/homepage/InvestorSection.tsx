
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Users, DollarSign, Globe, ArrowRight, Target, Zap, Shield } from 'lucide-react';

export const InvestorSection = () => {
  const marketStats = [
    {
      icon: Users,
      number: '500M+',
      label: 'Addressable Market',
      description: 'Digital-first Indians seeking financial inclusion'
    },
    {
      icon: DollarSign,
      number: '₹50L Cr',
      label: 'Market Opportunity',
      description: 'India\'s fintech market by 2027'
    },
    {
      icon: TrendingUp,
      number: '40%',
      label: 'YoY Growth',
      description: 'Digital payment adoption in India'
    },
    {
      icon: Globe,
      number: '12+',
      label: 'Languages',
      description: 'Regional language support for mass adoption'
    }
  ];

  const traction = [
    { metric: 'Pre-seed funding', value: 'Seeking ₹5 Cr', color: 'emerald' },
    { metric: 'MVP Status', value: 'Beta Ready', color: 'blue' },
    { metric: 'Team Size', value: '15+ Experts', color: 'purple' },
    { metric: 'Partnerships', value: '8+ Banks', color: 'orange' }
  ];

  const competitive_advantages = [
    {
      icon: Zap,
      title: 'AI-First Approach',
      description: 'Proprietary ML models for personalized financial recommendations'
    },
    {
      icon: Shield,
      title: 'Regulatory Compliance',
      description: 'Built with RBI guidelines and data localization requirements'
    },
    {
      icon: Target,
      title: 'Market Timing',
      description: 'Riding the wave of India\'s digital transformation and UPI adoption'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <TrendingUp className="h-8 w-8 text-emerald-400" />
              <span className="text-emerald-400 font-semibold text-lg">Investment Opportunity</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Join India's Next 
              <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent"> Fintech Unicorn</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Fin360 is positioned to capture the massive opportunity in India's underserved financial services market through cutting-edge AI and seamless user experience.
            </p>
          </div>

          {/* Market Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {marketStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <Icon className="h-8 w-8 text-emerald-400 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                    <div className="text-emerald-400 font-semibold mb-2">{stat.label}</div>
                    <div className="text-sm text-gray-300">{stat.description}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Traction Metrics */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">Current Traction & Funding Status</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {traction.map((item, index) => (
                <div key={index} className="text-center p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className={`text-2xl font-bold text-${item.color}-400 mb-2`}>{item.value}</div>
                  <div className="text-sm text-gray-300">{item.metric}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Competitive Advantages */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">Why Fin360 Will Win</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {competitive_advantages.map((advantage, index) => {
                const Icon = advantage.icon;
                return (
                  <Card key={index} className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-300">
                    <CardContent className="p-6">
                      <Icon className="h-8 w-8 text-emerald-400 mb-4" />
                      <h4 className="text-lg font-semibold mb-2">{advantage.title}</h4>
                      <p className="text-gray-300 text-sm">{advantage.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-emerald-600/20 to-blue-600/20 rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-4">Ready to Invest in India's Financial Future?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Join leading VCs and angel investors in backing the next generation of financial services for digital India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Download Pitch Deck
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                Schedule Meeting
              </Button>
            </div>
            <div className="mt-4 text-sm text-gray-400">
              Contact: founders@fin360.in | +91-9876543210
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
