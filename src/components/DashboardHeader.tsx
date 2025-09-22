
import React, { useState } from 'react';
import { Bell, Search, Download, Plus, Globe, FileText } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage, languages, Language } from '@/contexts/LanguageContext';

export const DashboardHeader = () => {
  const { currentLanguage, setLanguage, t } = useLanguage();

  return (
    <header className="bg-card/80 backdrop-blur-md border-b border-border/50 px-6 py-4 shadow-card-hover">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold gradient-text">{t('nav.dashboard')}</h1>
          <p className="text-muted-foreground">{t('dashboard.welcome')}, John! Here's your financial overview.</p>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            {t('dashboard.export')}
          </Button>
          
          <Button variant="default" size="sm" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
            <Plus className="h-4 w-4 mr-2" />
            {t('dashboard.newInvestment')}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Globe className="h-4 w-4 mr-2" />
                {languages.find(lang => lang.code === currentLanguage)?.nativeName}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as Language)}
                  className={currentLanguage === lang.code ? 'bg-primary/10 text-primary' : ''}
                >
                  {lang.nativeName}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 bg-red-500 text-white text-xs">
              3
            </Badge>
          </Button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-sm">JD</span>
            </div>
            <div className="text-right">
              <div className="font-semibold text-foreground">John Doe</div>
              <div className="text-xs text-muted-foreground">{t('dashboard.premiumMember')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Credit Report Banner */}
      <div className="mt-4 bg-gradient-card border border-border/50 rounded-xl p-4 shadow-card-hover">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{t('dashboard.freeCredit')}</h3>
              <p className="text-muted-foreground text-sm">{t('dashboard.creditDesc')}</p>
            </div>
          </div>
          <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
            {t('dashboard.viewCreditReport')}
          </Button>
        </div>
      </div>
    </header>
  );
};
