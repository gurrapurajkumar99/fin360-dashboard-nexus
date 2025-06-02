
import React, { useState } from 'react';
import { Bell, Search, Download, Plus, Globe, FileText } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const DashboardHeader = () => {
  const [language, setLanguage] = useState('English');

  const languages = ['English', 'हिंदी', 'मराठी', 'বাংলা', 'ગુજરાતી', 'தமிழ்', 'తెలుగు'];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Welcome back, John! Here's your financial overview.</p>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          
          <Button variant="default" size="sm" className="bg-orange-500 hover:bg-orange-600">
            <Plus className="h-4 w-4 mr-2" />
            New Investment
          </Button>

          <div className="relative">
            <Button variant="ghost" size="sm">
              <Globe className="h-4 w-4 mr-2" />
              {language}
            </Button>
          </div>

          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 bg-red-500 text-white text-xs">
              3
            </Badge>
          </Button>

          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">JD</span>
            </div>
            <div className="text-right">
              <div className="font-semibold text-gray-800">John Doe</div>
              <div className="text-xs text-gray-500">Premium Member</div>
            </div>
          </div>
        </div>
      </div>

      {/* Credit Report Banner */}
      <div className="mt-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900">Your Annual Free Credit Report is Available!</h3>
              <p className="text-blue-700 text-sm">Every Fin360 user gets one detailed credit report per year at no cost.</p>
            </div>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            View Credit Report
          </Button>
        </div>
      </div>
    </header>
  );
};
