
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, Users, Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const CTASection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-emerald-600 to-blue-600 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://plus.unsplash.com/premium_vector-1731394478776-085593cdbef6?q=80&w=3600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="Digital banking background" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-4 md:space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
              Ready to Transform India's Financial Landscape?
            </h2>
            <p className="text-lg md:text-xl text-emerald-100 max-w-2xl mx-auto">
              Join us in building the future of financial services. Whether you're an investor, partner, or early user - let's connect.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6 md:mt-8">
            <Button size="lg" className="bg-white text-emerald-600 hover:bg-gray-100 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold">
              <Download className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Download Pitch Deck
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-semibold">
              <Users className="mr-2 h-4 w-4 md:h-5 md:w-5" />
              Try Beta Version
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-emerald-100 bg-white/10 rounded-lg p-3">
              <Mail className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-sm md:text-base">founders@fin360.in</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-emerald-100 bg-white/10 rounded-lg p-3">
              <Phone className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-sm md:text-base">+91-9876543210</span>
            </div>
          </div>

          <div className="mt-6 md:mt-8 text-center">
            <div className="inline-flex items-center space-x-2 text-emerald-100 bg-white/10 rounded-full px-4 py-2">
              <Users className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-sm md:text-base">Seeking ₹5 Cr Pre-seed Investment</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
