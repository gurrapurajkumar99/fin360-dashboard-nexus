
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, CheckCircle, Users, TrendingUp, Shield, Zap, ArrowRight, Calculator, CreditCard, Smartphone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ProblemSolutionSection = () => {
  const { t } = useLanguage();

  const problems = [
    {
      icon: AlertTriangle,
      title: 'Scattered Financial Data',
      description: 'Indians have accounts across multiple banks, investments, and insurance platforms with no unified view.',
      stat: '80%',
      image: '/lovable-uploads/ddfe2f22-d7eb-4a60-a4a2-9cea75ca1dd8.png'
    },
    {
      icon: Users,
      title: 'Language Barriers',
      description: 'Most financial apps are in English, excluding millions of regional language users.',
      stat: '500M+',
      image: '/lovable-uploads/b7ecae41-c5bb-45e6-9ec1-6e98bb4ad806.png'
    },
    {
      icon: TrendingUp,
      title: 'Poor Financial Planning',
      description: 'Lack of personalized insights leads to poor financial decisions and missed opportunities.',
      stat: '65%',
      image: '/lovable-uploads/98e76cde-9dbe-4bb0-b829-10b89b5f4e39.png'
    }
  ];

  const solutions = [
    {
      icon: CheckCircle,
      title: 'Unified Financial Dashboard',
      description: 'Connect all your financial accounts in one secure, easy-to-use platform with real-time updates.',
      color: 'emerald'
    },
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: 'RBI-compliant security with advanced encryption, consent management, and data protection.',
      color: 'blue'
    },
    {
      icon: Zap,
      title: 'AI-Powered Insights',
      description: 'Personalized recommendations and financial planning powered by artificial intelligence in your language.',
      color: 'purple'
    }
  ];

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6">
              The Problem We're
              <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent"> Solving</span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto">
              Millions of Indians struggle with financial management due to fragmented systems and language barriers. Here's how we're changing that.
            </p>
          </div>

          {/* Problems Section with Images */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-center mb-6 md:mb-8 text-red-400">Current Challenges</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {problems.map((problem, index) => {
                const Icon = problem.icon;
                return (
                  <Card key={index} className="bg-red-900/20 backdrop-blur-lg border-red-500/30 hover:bg-red-900/30 transition-all duration-300 overflow-hidden">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={problem.image} 
                        alt={`${problem.title} illustration`}
                        className="w-full h-full object-cover opacity-80"
                        onError={(e) => {
                          e.currentTarget.src = `https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop`;
                        }}
                      />
                    </div>
                    <CardContent className="p-4 md:p-6 text-center">
                      <Icon className="h-6 w-6 md:h-8 md:w-8 text-red-400 mx-auto mb-3 md:mb-4" />
                      <div className="text-2xl md:text-3xl font-bold text-red-400 mb-2">{problem.stat}</div>
                      <div className="text-red-300 font-semibold mb-2 text-sm md:text-base">{problem.title}</div>
                      <div className="text-xs md:text-sm text-gray-300">{problem.description}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Real Impact Stats */}
          <div className="mb-12 md:mb-16 bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-2xl p-6 md:p-8 border border-red-500/20">
            <h3 className="text-xl md:text-2xl font-bold text-center mb-6 text-red-300">The Real Impact on Indian Families</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-red-400 mb-2">65%</div>
                <div className="text-xs md:text-sm text-gray-300">Have no emergency fund</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-red-400 mb-2">35%</div>
                <div className="text-xs md:text-sm text-gray-300">Understand investments</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-red-400 mb-2">70%</div>
                <div className="text-xs md:text-sm text-gray-300">Rely on informal lending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-red-400 mb-2">40%</div>
                <div className="text-xs md:text-sm text-gray-300">Increase in household debt</div>
              </div>
            </div>
          </div>

          {/* Solutions Section */}
          <div className="mb-12 md:mb-16">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-center mb-6 md:mb-8 text-emerald-400">Our Solutions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                return (
                  <Card key={index} className="bg-emerald-900/20 backdrop-blur-lg border-emerald-500/30 hover:bg-emerald-900/30 transition-all duration-300">
                    <CardContent className="p-4 md:p-6">
                      <div className={`w-12 h-12 md:w-16 md:h-16 bg-${solution.color}-100/20 rounded-2xl flex items-center justify-center mb-4`}>
                        <Icon className={`h-6 w-6 md:h-8 md:w-8 text-${solution.color}-400`} />
                      </div>
                      <h4 className="text-base md:text-lg font-semibold mb-2 text-emerald-300">{solution.title}</h4>
                      <p className="text-gray-300 text-xs md:text-sm">{solution.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* How Fin360 Works */}
          <div className="mb-12 md:mb-16 bg-gradient-to-r from-emerald-900/30 to-blue-900/30 rounded-2xl p-6 md:p-8 border border-emerald-500/20">
            <h3 className="text-xl md:text-2xl font-bold text-center mb-6 text-emerald-300">How Fin360 Transforms Your Financial Life</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Smartphone className="h-12 w-12 text-emerald-400 mx-auto mb-4" />
                <h4 className="font-semibold mb-2 text-emerald-300">Connect All Accounts</h4>
                <p className="text-sm text-gray-300">Securely link banks, investments, insurance, and loans in one app using RBI's Account Aggregator framework.</p>
              </div>
              <div className="text-center">
                <Calculator className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                <h4 className="font-semibold mb-2 text-blue-300">AI Analysis</h4>
                <p className="text-sm text-gray-300">Our AI analyzes your financial data to provide personalized insights and recommendations in your preferred language.</p>
              </div>
              <div className="text-center">
                <CreditCard className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                <h4 className="font-semibold mb-2 text-purple-300">Smart Decisions</h4>
                <p className="text-sm text-gray-300">Get tailored product recommendations, budget alerts, and investment opportunities based on your financial profile.</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-gradient-to-r from-emerald-600/20 to-blue-600/20 rounded-2xl p-6 md:p-8 border border-white/20">
            <h3 className="text-xl md:text-2xl font-bold mb-4">Ready to Transform Your Financial Life?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto text-sm md:text-base">
              Join thousands of Indians who are already using Fin360 to take control of their finances and build a better financial future.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm md:text-base">
                Get Started Today
                <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 text-sm md:text-base">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
