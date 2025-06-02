
import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">F</span>
                </div>
                <span className="text-xl font-bold">Fin360</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                {t('footer.tagline')}
              </p>
            </div>

            {/* Product Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">{t('footer.product')}</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-emerald-400 transition-colors">{t('footer.features')}</a></li>
                <li><a href="#pricing" className="hover:text-emerald-400 transition-colors">{t('footer.pricing')}</a></li>
                <li><a href="#integrations" className="hover:text-emerald-400 transition-colors">{t('footer.integrations')}</a></li>
                <li><a href="#faq" className="hover:text-emerald-400 transition-colors">{t('nav.faq')}</a></li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">{t('footer.company')}</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#about" className="hover:text-emerald-400 transition-colors">{t('footer.about')}</a></li>
                <li><a href="#blog" className="hover:text-emerald-400 transition-colors">{t('footer.blog')}</a></li>
                <li><a href="#careers" className="hover:text-emerald-400 transition-colors">{t('footer.careers')}</a></li>
                <li><a href="#contact" className="hover:text-emerald-400 transition-colors">{t('footer.contact')}</a></li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="font-semibold text-lg mb-4">{t('footer.legal')}</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#privacy" className="hover:text-emerald-400 transition-colors">{t('footer.privacy')}</a></li>
                <li><a href="#terms" className="hover:text-emerald-400 transition-colors">{t('footer.terms')}</a></li>
                <li><a href="#cookies" className="hover:text-emerald-400 transition-colors">{t('footer.cookies')}</a></li>
                <li><a href="#security" className="hover:text-emerald-400 transition-colors">{t('footer.security')}</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>{t('footer.rights')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
