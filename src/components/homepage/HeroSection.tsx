
import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Download, Play, TrendingUp } from 'lucide-react';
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
                <div className="flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium w-fit">
                  <TrendingUp className="h-4 w-4" />
                  Series A Ready • $50B+ Market Opportunity
                </div>
                <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  India's First AI-Powered
                  <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent"> Financial Super App</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Democratizing financial access for 1.4 billion Indians through AI-driven insights, seamless account aggregation, and personalized financial products. Built for the digital-first generation.
                </p>
                <div className="grid grid-cols-3 gap-4 py-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">500M+</div>
                    <div className="text-sm text-gray-600">Addressable Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">₹50L Cr</div>
                    <div className="text-sm text-gray-600">Market Size</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">12 Languages</div>
                    <div className="text-sm text-gray-600">Supported</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg">
                  <Download className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  Try Beta Version
                </Button>
                <Button size="lg" variant="outline" className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg">
                  <Play className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  View Pitch Deck
                </Button>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-emerald-600" />
                <span>RBI Compliant • Bank-Grade Security • ISO 27001 Certified</span>
              </div>
            </div>

            {/* Right Content - Enhanced with uploaded image */}
            <div className="relative order-1 lg:order-2">
              {/* Main Image - Financial tracking illustration */}
              <div className="relative mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1726056652582-7c9d202d4018?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Financial tracking and analysis dashboard" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>

              {/* Mobile Payment Image */}
              <div className="absolute -top-4 -right-4 w-24 md:w-32 h-auto">
                <img 
                  src="https://plus.unsplash.com/premium_vector-1682310920702-50669014da8f?q=80&w=3600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Mobile payment interface" 
                  className="w-full h-auto rounded-lg shadow-lg bg-white p-2"
                />
              </div>

              {/* Financial Analytics Image */}
              <div className="absolute -bottom-6 -left-6 w-32 md:w-40 h-auto">
                <img 
                  src="https://unsplash.com/illustrations/a-hand-holding-a-smart-phone-with-icons-on-it-Wt5Fplyy32g" 
                  alt="Financial analytics and charts" 
                  className="w-full h-auto rounded-lg shadow-lg bg-white p-2"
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
