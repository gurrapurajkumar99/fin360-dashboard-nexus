
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Twitter, Mail } from 'lucide-react';

export const TeamSection = () => {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
              Meet the Founder
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
              Driven by a vision to democratize financial services for every Indian, regardless of their language or location.
            </p>
          </div>

          {/* Founder Card */}
          <div className="flex justify-center">
            <Card className="max-w-md w-full hover:shadow-lg transition-all duration-300 bg-white">
              <CardContent className="p-6 md:p-8 text-center">
                <div className="mb-6">
                  <img 
                    src="/lovable-uploads/014b7738-8c25-4067-9bec-dfb093df9f58.png" 
                    alt="Raj Kumar Gurrapu - CEO & Founder" 
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto object-cover border-4 border-emerald-500 shadow-lg"
                  />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  Raj Kumar Gurrapu
                </h3>
                <p className="text-emerald-600 font-semibold mb-4 text-base md:text-lg">
                  CEO & Founder
                </p>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                  Passionate about building technology solutions that solve real problems for millions of Indians. 
                  With a vision to make financial services accessible to every Indian in their preferred language.
                </p>
                
                {/* Vision Statement */}
                <div className="bg-emerald-50 rounded-lg p-4 mb-6">
                  <p className="text-emerald-800 text-sm md:text-base font-medium italic">
                    "My mission is to empower 500M+ Indians with financial freedom through technology that speaks their language."
                  </p>
                </div>

                {/* Contact Links */}
                <div className="flex justify-center space-x-4">
                  <a 
                    href="mailto:founder@fin360.in" 
                    className="p-2 bg-emerald-100 text-emerald-600 rounded-full hover:bg-emerald-200 transition-colors"
                    title="Email"
                  >
                    <Mail className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                    title="Twitter"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full">
              <span className="text-sm md:text-base font-medium">
                Building the future of financial inclusion in India
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
