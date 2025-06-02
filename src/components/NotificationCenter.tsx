
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Calendar, CreditCard, AlertTriangle, TrendingUp } from "lucide-react";

export const NotificationCenter = () => {
  const [notifications] = useState([
    {
      id: 1,
      type: 'emi',
      title: 'EMI Due Tomorrow',
      message: 'Your home loan EMI of ₹45,000 is due tomorrow',
      icon: CreditCard,
      color: 'red',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'insurance',
      title: 'Insurance Renewal',
      message: 'Your term insurance policy expires in 15 days',
      icon: Calendar,
      color: 'orange',
      time: '1 day ago'
    },
    {
      id: 3,
      type: 'investment',
      title: 'Investment Opportunity',
      message: 'Your portfolio could benefit from more diversification',
      icon: TrendingUp,
      color: 'blue',
      time: '3 days ago'
    },
    {
      id: 4,
      type: 'tax',
      title: 'Tax Filing Reminder',
      message: 'ITR filing deadline is approaching - 30 days left',
      icon: AlertTriangle,
      color: 'yellow',
      time: '1 week ago'
    }
  ]);

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Bell className="h-5 w-5 text-emerald-600" />
          Notifications & Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notifications.map((notification) => {
            const Icon = notification.icon;
            return (
              <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50/50 hover:bg-slate-100/50 transition-colors">
                <div className={`p-2 rounded-lg bg-${notification.color}-100`}>
                  <Icon className={`h-4 w-4 text-${notification.color}-600`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-800">{notification.title}</h4>
                  <p className="text-sm text-slate-600">{notification.message}</p>
                  <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                </div>
                <Button size="sm" variant="ghost">
                  View
                </Button>
              </div>
            );
          })}
        </div>
        
        <div className="mt-6 pt-4 border-t">
          <Button variant="outline" className="w-full">
            View All Notifications
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
