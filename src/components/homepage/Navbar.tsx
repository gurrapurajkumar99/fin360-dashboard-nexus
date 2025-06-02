
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage, languages, Language } from '@/contexts/LanguageContext';
import { LoginForm } from '@/components/LoginForm';

export const Navbar = () => {
  const { currentLanguage, setLanguage, t } = useLanguage();
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  if (showLogin) {
    return <LoginForm />;
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Fin360</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t('nav.features')}
            </a>
            <a href="#how-it-works" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t('nav.howItWorks')}
            </a>
            <a href="#testimonials" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t('nav.testimonials')}
            </a>
            <a href="#team" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t('nav.team')}
            </a>
            <a href="#faq" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t('nav.faq')}
            </a>
          </div>

          {/* Language Selector & Auth Buttons */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                className="flex items-center space-x-1"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">
                  {languages.find(lang => lang.code === currentLanguage)?.nativeName}
                </span>
              </Button>
              
              {showLanguageDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border z-50 max-h-64 overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code as Language);
                        setShowLanguageDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors ${
                        currentLanguage === lang.code ? 'bg-emerald-50 text-emerald-600' : 'text-gray-700'
                      }`}
                    >
                      {lang.nativeName}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center space-x-2">
              <Button
                variant="ghost"
                onClick={() => setShowLogin(true)}
                className="text-gray-700 hover:text-emerald-600"
              >
                {t('nav.login')}
              </Button>
              <Button
                onClick={() => setShowLogin(true)}
                className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700"
              >
                {t('nav.register')}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              {showMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#features" className="text-gray-700 hover:text-emerald-600 transition-colors">
                {t('nav.features')}
              </a>
              <a href="#how-it-works" className="text-gray-700 hover:text-emerald-600 transition-colors">
                {t('nav.howItWorks')}
              </a>
              <a href="#testimonials" className="text-gray-700 hover:text-emerald-600 transition-colors">
                {t('nav.testimonials')}
              </a>
              <a href="#team" className="text-gray-700 hover:text-emerald-600 transition-colors">
                {t('nav.team')}
              </a>
              <a href="#faq" className="text-gray-700 hover:text-emerald-600 transition-colors">
                {t('nav.faq')}
              </a>
              <div className="pt-4 border-t border-gray-200 flex flex-col space-y-2">
                <Button
                  variant="ghost"
                  onClick={() => setShowLogin(true)}
                  className="justify-start text-gray-700 hover:text-emerald-600"
                >
                  {t('nav.login')}
                </Button>
                <Button
                  onClick={() => setShowLogin(true)}
                  className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white hover:from-emerald-600 hover:to-blue-700"
                >
                  {t('nav.register')}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
