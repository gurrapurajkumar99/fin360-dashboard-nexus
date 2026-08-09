
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  CreditCard, 
  Plus, 
  Eye, 
  EyeOff,
  TrendingUp,
  Calendar,
  IndianRupee,
  ShoppingCart,
  Zap,
  Gift
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";
import { useLanguage } from '@/contexts/LanguageContext';

export const CardsPage = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('cards');
  const [showCardNumbers, setShowCardNumbers] = useState({});

  const creditCards = [
    {
      id: 1,
      bank: 'HDFC Bank',
      name: 'HDFC Regalia Credit Card',
      type: 'Credit',
      number: '4532 1234 5678 9012',
      limit: 500000,
      used: 125000,
      availableLimit: 375000,
      dueDate: '15th Jun 2024',
      minDue: 3500,
      totalDue: 45000,
      rewardPoints: 12500,
      cardColor: 'from-purple-600 to-blue-600'
    },
    {
      id: 2,
      bank: 'ICICI Bank',
      name: 'ICICI Amazon Pay Credit Card',
      type: 'Credit',
      number: '5234 5678 9012 3456',
      limit: 300000,
      used: 85000,
      availableLimit: 215000,
      dueDate: '20th Jun 2024',
      minDue: 2100,
      totalDue: 28500,
      rewardPoints: 8750,
      cardColor: 'from-orange-500 to-red-500'
    }
  ];

  const debitCards = [
    {
      id: 3,
      bank: 'HDFC Bank',
      name: 'HDFC Millennia Debit Card',
      type: 'Debit',
      number: '4532 9876 5432 1098',
      accountBalance: 125000,
      monthlySpend: 35000,
      cardColor: 'from-green-500 to-teal-500'
    },
    {
      id: 4,
      bank: 'SBI',
      name: 'SBI Platinum Debit Card',
      type: 'Debit',
      number: '6234 8765 4321 0987',
      accountBalance: 85000,
      monthlySpend: 22000,
      cardColor: 'from-blue-500 to-indigo-500'
    }
  ];

  const toggleCardVisibility = (cardId) => {
    setShowCardNumbers(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const maskCardNumber = (number, show) => {
    if (show) return number;
    return number.replace(/\d{4} \d{4} \d{4}/, '**** **** ****');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">{t('cards.title')}</h1>
              <p className="text-gray-600">{t('cards.subtitle')}</p>
            </div>

            <AIRecommendations section="cards" />

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <Button
                variant={activeTab === 'cards' ? 'default' : 'outline'}
                onClick={() => setActiveTab('cards')}
                className="flex items-center gap-2"
              >
                <CreditCard className="h-4 w-4" />
                {t('cards.allCards')}
              </Button>
              <Button
                variant={activeTab === 'transactions' ? 'default' : 'outline'}
                onClick={() => setActiveTab('transactions')}
              >
                {t('cards.transactions')}
              </Button>
              <Button
                variant={activeTab === 'rewards' ? 'default' : 'outline'}
                onClick={() => setActiveTab('rewards')}
              >
                {t('cards.rewards')}
              </Button>
            </div>

            {activeTab === 'cards' && (
              <div className="space-y-6">
                {/* Credit Cards */}
                <div>
                  <h2 className="text-xl font-semibold mb-4">{t('cards.creditCards')}</h2>
                  <div className="grid gap-6">
                    {creditCards.map((card) => (
                      <Card key={card.id} className="overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-6">
                            <div className={`p-6 rounded-xl bg-gradient-to-r ${card.cardColor} text-white min-w-80`}>
                              <div className="flex justify-between items-start mb-4">
                                <div>
                                  <p className="text-sm opacity-90">{card.bank}</p>
                                  <p className="font-semibold">{card.name}</p>
                                </div>
                                <CreditCard className="h-8 w-8" />
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <p className="text-lg font-mono tracking-wider">
                                    {maskCardNumber(card.number, showCardNumbers[card.id])}
                                  </p>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleCardVisibility(card.id)}
                                    className="text-white hover:bg-white/20"
                                  >
                                    {showCardNumbers[card.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                  </Button>
                                </div>
                              </div>
                            </div>
                            
                            <div className="ml-6 flex-1">
                              <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                  <p className="text-sm text-gray-600">{t('cards.creditLimit')}</p>
                                  <p className="font-semibold flex items-center">
                                    <IndianRupee className="h-4 w-4" />
                                    {(card.limit / 100000).toFixed(1)}L
                                  </p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">{t('cards.availableLimit')}</p>
                                  <p className="font-semibold text-green-600 flex items-center">
                                    <IndianRupee className="h-4 w-4" />
                                    {(card.availableLimit / 100000).toFixed(1)}L
                                  </p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">{t('cards.totalDue')}</p>
                                  <p className="font-semibold text-red-600 flex items-center">
                                    <IndianRupee className="h-4 w-4" />
                                    {card.totalDue.toLocaleString()}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">{t('cards.rewardPoints')}</p>
                                  <p className="font-semibold text-blue-600">{card.rewardPoints.toLocaleString()}</p>
                                </div>
                              </div>
                              
                              <div className="mb-4">
                                <div className="flex justify-between text-sm mb-2">
                                  <span>{t('cards.utilization')}</span>
                                  <span>{Math.round((card.used / card.limit) * 100)}%</span>
                                </div>
                                <Progress value={(card.used / card.limit) * 100} className="h-2" />
                              </div>
                              
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm">{t('cards.payBill')}</Button>
                                <Button variant="outline" size="sm">{t('cards.viewStatement')}</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Debit Cards */}
                <div>
                  <h2 className="text-xl font-semibold mb-4">{t('cards.debitCards')}</h2>
                  <div className="grid gap-6">
                    {debitCards.map((card) => (
                      <Card key={card.id} className="overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className={`p-6 rounded-xl bg-gradient-to-r ${card.cardColor} text-white min-w-80`}>
                              <div className="flex justify-between items-start mb-4">
                                <div>
                                  <p className="text-sm opacity-90">{card.bank}</p>
                                  <p className="font-semibold">{card.name}</p>
                                </div>
                                <CreditCard className="h-8 w-8" />
                              </div>
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <p className="text-lg font-mono tracking-wider">
                                    {maskCardNumber(card.number, showCardNumbers[card.id])}
                                  </p>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => toggleCardVisibility(card.id)}
                                    className="text-white hover:bg-white/20"
                                  >
                                    {showCardNumbers[card.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                  </Button>
                                </div>
                              </div>
                            </div>
                            
                            <div className="ml-6 flex-1">
                              <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                  <p className="text-sm text-gray-600">{t('cards.accountBalance')}</p>
                                  <p className="font-semibold flex items-center">
                                    <IndianRupee className="h-4 w-4" />
                                    {(card.accountBalance / 100000).toFixed(1)}L
                                  </p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">{t('cards.monthlySpend')}</p>
                                  <p className="font-semibold flex items-center">
                                    <IndianRupee className="h-4 w-4" />
                                    {card.monthlySpend.toLocaleString()}
                                  </p>
                                </div>
                              </div>
                              
                              <div className="flex gap-2">
                                <Button variant="outline" size="sm">{t('cards.blockCard')}</Button>
                                <Button variant="outline" size="sm">{t('cards.viewTransactions')}</Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                <Card className="border-dashed border-2 border-gray-300">
                  <CardContent className="p-8 text-center">
                    <Plus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">{t('cards.addCard')}</h3>
                    <p className="text-gray-600 mb-4">Connect your credit or debit cards to track spending</p>
                    <Button className="bg-orange-500 hover:bg-orange-600">
                      {t('cards.addCard')}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'rewards' && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Gift className="h-5 w-5" />
                      Total Reward Points
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-600 mb-2">21,250 Points</div>
                    <p className="text-gray-600 flex items-center">
                      ≈ <IndianRupee className="h-4 w-4 ml-1 mr-1" />8,500 value
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
