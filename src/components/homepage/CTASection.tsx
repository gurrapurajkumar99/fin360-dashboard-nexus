
import React from 'react';
import { Button } from '@/components/ui/button';
import { Users, Mail, Phone, BookOpen, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const CTASection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-emerald-600 to-blue-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-4 md:space-y-6">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
              Ready to Transform Your Financial Life?
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-emerald-100 max-w-2xl mx-auto">
              Join the revolution in financial services. Experience the power of unified financial management in your preferred language.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mt-6 md:mt-8">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-4 md:px-6 lg:px-8 py-3 md:py-4 text-sm md:text-base lg:text-lg font-semibold">
              <Users className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Join Beta Community
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 px-4 md:px-6 lg:px-8 py-3 md:py-4 text-sm md:text-base lg:text-lg font-semibold">
              <BookOpen className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Explore Features
            </Button>
          </div>

          <div className="mt-6 md:mt-8 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-emerald-100 bg-white/10 rounded-lg p-3">
              <Mail className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-xs md:text-sm lg:text-base">founder@fin360.in</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-emerald-100 bg-white/10 rounded-lg p-3">
              <Phone className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-xs md:text-sm lg:text-base">+91-9876543210</span>
            </div>
          </div>

          <div className="mt-6 md:mt-8 text-center">
            <div className="inline-flex items-center space-x-2 text-emerald-100 bg-white/10 rounded-full px-3 md:px-4 py-2">
              <Target className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-xs md:text-sm lg:text-base">Empowering 500M+ Indians with Financial Freedom</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
