import React, { useState } from 'react';
import { 
  Home, 
  TrendingUp, 
  CreditCard, 
  Shield, 
  FileText, 
  Landmark,
  Receipt,
  Gift,
  HelpCircle,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const DashboardSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true, path: '/dashboard' },
    { icon: TrendingUp, label: 'Investments', path: '/investments' },
    { icon: CreditCard, label: 'Loans', path: '/loans' },
    { icon: Shield, label: 'Insurance', path: '/insurance' },
    { icon: FileText, label: 'Documents', path: '/documents' },
    { icon: Landmark, label: 'Accounts', badge: 'New', path: '/accounts' },
    { icon: Receipt, label: 'Tax', path: '/tax' },
    { icon: FileText, label: 'Reports', path: '/reports' },
    { icon: Gift, label: 'Rewards', badge: 'New', path: '/rewards' },
    { icon: HelpCircle, label: 'Support', path: '/support' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">F</span>
            </div>
            <span className="text-xl font-bold text-gray-800">Fin360</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="h-8 w-8 p-0"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="relative">
              <button
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  item.active 
                    ? 'bg-orange-50 text-orange-600 border-l-4 border-orange-500' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!isCollapsed && (
                  <>
                    <span className="font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            </div>
          );
        })}
      </nav>
    </div>
  );
};
