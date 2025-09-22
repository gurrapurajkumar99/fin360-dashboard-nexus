
import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footer = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-foreground via-foreground/95 to-foreground/90 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="relative w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
                <span className="text-white font-bold text-lg">F</span>
                <div className="absolute inset-0 bg-gradient-primary rounded-xl opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              <span className="text-2xl font-bold gradient-text">Finance 360°</span>
            </div>
            <p className="text-white/70 mb-2">{String(t('footer.tagline'))}</p>
            <p className="text-white/60">{String(t('footer.description'))}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-semibold mb-4 text-primary-glow">{String(t('footer.product'))}</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-primary-glow transition-colors">{String(t('footer.features'))}</a></li>
                <li><a href="#" className="hover:text-primary-glow transition-colors">{String(t('footer.pricing'))}</a></li>
                <li><a href="#" className="hover:text-primary-glow transition-colors">{String(t('footer.integrations'))}</a></li>
                <li><a href="#" className="hover:text-primary-glow transition-colors">{String(t('footer.faq'))}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-green-400">{String(t('footer.company'))}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.about'))}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.blog'))}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.careers'))}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.contact'))}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-blue-400">{String(t('footer.legal'))}</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.privacy'))}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.terms'))}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.cookies'))}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{String(t('footer.security'))}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-purple-400">{String(t('footer.contact'))}</h4>
              <div className="space-y-2 text-gray-400">
                <p>founder@fin360.in</p>
                <p>+91-9876543210</p>
                <div className="pt-4">
                  <Button 
                    onClick={() => navigate('/register')}
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300 w-full"
                  >
                    {String(t('nav.register'))}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-500">
            <p>{String(t('footer.copyright'))}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
