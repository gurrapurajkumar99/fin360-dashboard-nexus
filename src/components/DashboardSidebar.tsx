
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
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Fin360</span>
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
                className={`w-full justify-start ${
                  isActive 
                    ? 'bg-gradient-to-r from-orange-500 to-green-600 text-white' 
                    : 'text-gray-700 hover:bg-gray-100'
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
      <div className="p-3 border-t border-gray-200">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-3" />
          {t('dashboard.logout')}
        </Button>
      </div>
    </div>
  );
};
