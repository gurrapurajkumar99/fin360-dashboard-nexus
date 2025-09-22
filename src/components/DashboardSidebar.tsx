
import React from 'react';
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  CreditCard,
  Shield, 
  FileText, 
  Banknote, 
  Calculator,
  BarChart3,
  Gift,
  HelpCircle,
  Settings,
  LogOut
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const DashboardSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const menuItems = [
    { icon: LayoutDashboard, label: t('nav.dashboard'), path: '/dashboard' },
    { icon: TrendingUp, label: t('dashboard.investments'), path: '/investments' },
    { icon: CreditCard, label: t('dashboard.loans'), path: '/loans' },
    { icon: CreditCard, label: t('dashboard.cards'), path: '/cards' },
    { icon: Shield, label: t('dashboard.insurance'), path: '/insurance' },
    { icon: FileText, label: t('dashboard.documents'), path: '/documents' },
    { icon: Banknote, label: t('dashboard.accounts'), path: '/accounts' },
    { icon: Calculator, label: t('dashboard.tax'), path: '/tax' },
    { icon: BarChart3, label: t('dashboard.reports'), path: '/reports' },
    { icon: Gift, label: t('dashboard.rewards'), path: '/rewards' },
    { icon: HelpCircle, label: t('dashboard.support'), path: '/support' },
    { icon: Settings, label: t('dashboard.settings'), path: '/settings' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('fin360_authenticated');
    navigate('/');
  };

  return (
    <div className="w-64 bg-card border-r border-border/50 h-screen flex flex-col shadow-card-hover">
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center space-x-3">
          <div className="relative w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center shadow-glow">
            <span className="text-white font-bold text-lg tracking-tight">F</span>
            <div className="absolute inset-0 bg-gradient-primary rounded-xl opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
          </div>
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">Finance 360°</span>
        </div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-4">
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Button
                key={item.path}
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-primary text-white shadow-glow' 
                    : 'text-foreground/70 hover:bg-accent/50 hover:text-accent-foreground'
                }`}
                onClick={() => navigate(item.path)}
              >
                <Icon className="h-4 w-4 mr-3" />
                {item.label}
              </Button>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="p-3 border-t border-border/50">
        <Button
          variant="ghost"
          className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-3" />
          {t('dashboard.logout')}
        </Button>
      </div>
    </div>
  );
};
