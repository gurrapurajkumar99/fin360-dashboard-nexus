
import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Play, TrendingUp, Users, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
              <div className="space-y-4 md:space-y-6">
                <div className="flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium w-fit">
                  <TrendingUp className="h-3 w-3 md:h-4 md:w-4" />
                  Solving Real Problems • Empowering 500M+ Indians
                </div>
                <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                  India's First AI-Powered
                  <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent"> Financial Super App</span>
                </h1>
                <p className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed">
                  Democratizing financial access for 1.4 billion Indians through AI-driven insights, seamless account aggregation, and personalized financial products. Built for the digital-first generation.
                </p>
                
                {/* Founder Introduction */}
                <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 md:p-6 border border-gray-200 shadow-sm">
                  <div className="flex items-center gap-3 md:gap-4">
                    <img 
                      src="/lovable-uploads/014b7738-8c25-4067-9bec-dfb093df9f58.png" 
                      alt="Raj Kumar Gurrapu - CEO & Founder" 
                      className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover border-2 border-emerald-500"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face";
                      }}
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm md:text-base">Raj Kumar Gurrapu</h3>
                      <p className="text-xs md:text-sm text-emerald-600 font-medium">CEO & Founder</p>
                      <p className="text-xs md:text-sm text-gray-600 mt-1">Building the future of financial inclusion in India</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 md:gap-4 py-4">
                  <div className="text-center">
                    <div className="text-lg md:text-2xl font-bold text-emerald-600">500M+</div>
                    <div className="text-xs md:text-sm text-gray-600">Addressable Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg md:text-2xl font-bold text-blue-600">₹50L Cr</div>
                    <div className="text-xs md:text-sm text-gray-600">Market Size</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg md:text-2xl font-bold text-purple-600">12+</div>
                    <div className="text-xs md:text-sm text-gray-600">Languages</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700 px-4 md:px-6 lg:px-8 py-3 md:py-4 text-sm md:text-base lg:text-lg">
                  <Users className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  Join Beta Version
                </Button>
                <Button size="lg" variant="outline" className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-4 md:px-6 lg:px-8 py-3 md:py-4 text-sm md:text-base lg:text-lg">
                  <Target className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  Explore Features
                </Button>
              </div>

              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600">
                <Shield className="h-3 w-3 md:h-4 md:w-4 text-emerald-600" />
                <span>RBI Compliant • Bank-Grade Security • ISO 27001 Certified</span>
              </div>
            </div>

            {/* Right Content - Enhanced with uploaded images */}
            <div className="relative order-1 lg:order-2">
              {/* Main Image - Financial tracking illustration */}
              <div className="relative mb-4 md:mb-6">
                <img 
                  src="/lovable-uploads/420aa656-3c1e-441a-860a-368724e4d625.png" 
                  alt="Financial tracking and analysis" 
                  className="w-full h-auto rounded-2xl shadow-2xl"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop";
                  }}
                />
              </div>

              {/* Financial struggle image */}
              <div className="absolute -top-2 md:-top-4 -right-2 md:-right-4 w-20 md:w-32 h-auto">
                <img 
                  src="/lovable-uploads/80f93099-272c-4791-ac66-cc34926dd4b9.png" 
                  alt="Financial management challenges" 
                  className="w-full h-auto rounded-lg shadow-lg bg-white p-1 md:p-2"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=300&h=200&fit=crop";
                  }}
                />
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-1 md:-top-2 -left-1 md:-left-2 bg-emerald-500 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                850 Credit Score
              </div>
              <div className="absolute -bottom-1 md:-bottom-2 -right-1 md:-right-2 bg-blue-500 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                ₹2.5L Available Limit
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
