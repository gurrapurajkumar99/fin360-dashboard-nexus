
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage, languages, Language } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const { currentLanguage, setLanguage, t } = useLanguage();
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="bg-white/80 border-b border-border/50 sticky top-0 z-50 backdrop-blur-md shadow-card-hover">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-lg tracking-tight">F</span>
              <div className="absolute inset-0 bg-gradient-primary rounded-xl opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">Finance 360°</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-foreground/70 hover:text-primary transition-colors font-medium">
              {t('nav.features')}
            </a>
            <a href="#how-it-works" className="text-foreground/70 hover:text-primary transition-colors font-medium">
              {t('nav.howItWorks')}
            </a>
            <a href="#testimonials" className="text-foreground/70 hover:text-primary transition-colors font-medium">
              {t('nav.testimonials')}
            </a>
            <a href="#team" className="text-foreground/70 hover:text-primary transition-colors font-medium">
              {t('nav.team')}
            </a>
            <a href="#faq" className="text-foreground/70 hover:text-primary transition-colors font-medium">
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
                onClick={() => navigate('/login')}
                className="text-foreground/70 hover:text-primary font-medium"
              >
                {t('nav.login')}
              </Button>
              <Button
                onClick={() => navigate('/register')}
                className="bg-gradient-primary text-white hover:shadow-glow transition-all duration-300"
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
                  onClick={() => navigate('/login')}
                  className="justify-start text-gray-700 hover:text-emerald-600"
                >
                  {t('nav.login')}
                </Button>
                <Button
                  onClick={() => navigate('/register')}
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
