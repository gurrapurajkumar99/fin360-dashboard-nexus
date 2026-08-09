
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Banknote, 
  Plus, 
  Eye, 
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Coffee,
  Car,
  Smartphone,
  AlertTriangle,
  Shield,
  Check
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";
import { useLanguage } from '@/contexts/LanguageContext';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export const AccountsPage = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [accountsConnected, setAccountsConnected] = useState(true);

  const accounts = [
    {
      bank: 'HDFC Bank',
      type: 'Savings Account',
      accountNumber: 'XXXX1234',
      balance: '₹45,000',
      lastSync: '10 minutes ago'
    },
    {
      bank: 'ICICI Bank',
      type: 'Salary Account',
      accountNumber: 'XXXX5678',
      balance: '₹78,500',
      lastSync: '1 hour ago'
    },
    {
      bank: 'SBI',
      type: 'Current Account',
      accountNumber: 'XXXX9012',
      balance: '₹1,25,000',
      lastSync: '2 hours ago'
    }
  ];

  const spendingData = [
    { name: 'Shopping', value: 30, amount: 15000, color: '#FF6B35' },
    { name: 'Food & Dining', value: 20, amount: 10000, color: '#F7931E' },
    { name: 'Utilities', value: 15, amount: 7500, color: '#FFD23F' },
    { name: 'Entertainment', value: 10, amount: 5000, color: '#06D6A0' },
    { name: 'Transportation', value: 8, amount: 4000, color: '#118AB2' },
    { name: 'Others', value: 17, amount: 8500, color: '#073B4C' }
  ];

  const recentTransactions = [
    {
      id: 1,
      merchant: 'Amazon.in',
      date: 'Today • 10:30 AM',
      bank: 'HDFC Bank',
      amount: '₹2,499',
      type: 'debit',
      icon: ShoppingCart,
      category: 'Shopping',
      status: 'completed'
    },
    {
      id: 2,
      merchant: 'Salary Credit',
      date: 'Yesterday • 9:00 AM',
      bank: 'ICICI Bank',
      amount: '+₹75,000',
      type: 'credit',
      icon: TrendingUp,
      category: 'Income',
      status: 'completed'
    },
    {
      id: 3,
      merchant: 'Swiggy',
      date: 'May 15, 2025 • 8:30 PM',
      bank: 'SBI',
      amount: '₹750',
      type: 'debit',
      icon: Coffee,
      category: 'Food & Dining',
      status: 'completed'
    },
    {
      id: 4,
      merchant: 'Uber',
      date: 'May 14, 2025 • 6:15 PM',
      bank: 'HDFC Bank',
      amount: '₹385',
      type: 'debit',
      icon: Car,
      category: 'Transportation',
      status: 'completed'
    },
    {
      id: 5,
      merchant: 'Mobile Recharge',
      date: 'May 13, 2025 • 2:30 PM',
      bank: 'ICICI Bank',
      amount: '₹399',
      type: 'debit',
      icon: Smartphone,
      category: 'Utilities',
      status: 'completed'
    }
  ];

  const monthlySpending = [
    { month: 'Jan', amount: 45000 },
    { month: 'Feb', amount: 52000 },
    { month: 'Mar', amount: 48000 },
    { month: 'Apr', amount: 55000 },
    { month: 'May', amount: 50000 },
    { month: 'Jun', amount: 47000 }
  ];

  const ConsentModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-md mx-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Account Aggregator Consent
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-600">
            Fin360 uses India's Account Aggregator framework to securely access your bank account data with your explicit consent.
          </p>
          
          <div className="space-y-3">
            <h4 className="font-semibold">We will access:</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Account balance information
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Transaction history (last 12 months)
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Account holder details
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Your data is secure:</strong> We only read your data, never store it on our servers. You can revoke access anytime.
            </p>
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={() => {
                setShowConsentModal(false);
                setAccountsConnected(true);
              }}
              className="flex-1"
            >
              I Consent
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setShowConsentModal(false)}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Bank Accounts</h1>
              <p className="text-gray-600">Connect and manage all your bank accounts through Account Aggregator framework</p>
            </div>

            <AIRecommendations section="accounts" />

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <Button
                variant={activeTab === 'overview' ? 'default' : 'outline'}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </Button>
              <Button
                variant={activeTab === 'transactions' ? 'default' : 'outline'}
                onClick={() => setActiveTab('transactions')}
              >
                Transactions
              </Button>
              <Button
                variant={activeTab === 'spending' ? 'default' : 'outline'}
                onClick={() => setActiveTab('spending')}
              >
                Spending Analysis
              </Button>
              <Button
                variant={activeTab === 'insights' ? 'default' : 'outline'}
                onClick={() => setActiveTab('insights')}
              >
                Insights
              </Button>
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-50 rounded-xl">
                          <Banknote className="h-6 w-6 text-green-600" />
                        </div>
                        <Badge className="bg-green-100 text-green-700">
                          +5.2%
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Total Balance</p>
                        <p className="text-2xl font-bold text-gray-800">₹2,48,500</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 rounded-xl">
                          <TrendingUp className="h-6 w-6 text-blue-600" />
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">
                          +10%
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Monthly Income</p>
                        <p className="text-2xl font-bold text-gray-800">₹75,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-red-50 rounded-xl">
                          <TrendingDown className="h-6 w-6 text-red-600" />
                        </div>
                        <Badge className="bg-red-100 text-red-700">
                          +8.3%
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Monthly Expenses</p>
                        <p className="text-2xl font-bold text-gray-800">₹50,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-50 rounded-xl">
                          <TrendingUp className="h-6 w-6 text-purple-600" />
                        </div>
                        <Badge className="bg-purple-100 text-purple-700">
                          +2.1%
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Savings Rate</p>
                        <p className="text-2xl font-bold text-gray-800">33.3%</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Connected Accounts */}
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Connected Accounts</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {accounts.map((account, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="p-3 bg-orange-50 rounded-xl">
                            <Banknote className="h-6 w-6 text-orange-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">{account.bank}</h3>
                            <p className="text-sm text-gray-600">{account.type}</p>
                            <p className="text-xs text-gray-500">Account Number: {account.accountNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-800">{account.balance}</p>
                          <p className="text-xs text-gray-500">Last Synced: {account.lastSync}</p>
                          <Button variant="outline" size="sm" className="mt-2">
                            View Transactions
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button 
                      className="w-full bg-orange-500 hover:bg-orange-600"
                      onClick={() => setShowConsentModal(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Connect New Account
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                    <p className="text-gray-600">Your latest financial activity across all accounts</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentTransactions.map((transaction) => {
                        const Icon = transaction.icon;
                        return (
                          <div key={transaction.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex items-center space-x-4">
                              <div className={`p-3 rounded-xl ${
                                transaction.type === 'credit' ? 'bg-green-50' : 'bg-red-50'
                              }`}>
                                <Icon className={`h-5 w-5 ${
                                  transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                                }`} />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-800">{transaction.merchant}</h3>
                                <p className="text-sm text-gray-600">{transaction.date} • {transaction.bank}</p>
                                <p className="text-xs text-gray-500">{transaction.category}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className={`font-semibold ${
                                transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {transaction.amount}
                              </p>
                              <Badge variant="outline" className="text-xs">
                                {transaction.status}
                              </Badge>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      View All Transactions
                    </Button>
                  </CardContent>
                </Card>

                {/* Monthly Spending Trend */}
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Monthly Spending Trend</CardTitle>
                    <p className="text-gray-600">Your spending pattern over the last 6 months</p>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={monthlySpending}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                        <Bar dataKey="amount" fill="#FF6B35" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'spending' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Spending Pie Chart */}
                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>Monthly Spending by Category</CardTitle>
                      <p className="text-gray-600">Your spending breakdown for May 2025</p>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={spendingData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {spendingData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  {/* Spending Categories */}
                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>Spending Categories</CardTitle>
                      <p className="text-gray-600">Breakdown of your expenses</p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {spendingData.map((category, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div 
                              className="w-4 h-4 rounded-full" 
                              style={{ backgroundColor: category.color }}
                            ></div>
                            <span className="font-medium text-gray-800">{category.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">₹{category.amount.toLocaleString()}</p>
                            <p className="text-sm text-gray-600">{category.value}%</p>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'insights' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md border-l-4 border-red-500">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      Unusual Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      We've detected an unusual transaction on your HDFC Bank account on May 15, 2025.
                    </p>
                    <div className="p-4 bg-gray-50 rounded-lg mb-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Online Payment</p>
                          <p className="text-sm text-gray-600">May 15, 2025 • 11:45 PM • HDFC Bank</p>
                        </div>
                        <p className="font-semibold text-red-600">₹15,000</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">
                      This transaction is unusual based on your spending patterns. If you don't recognize this transaction, please contact your bank immediately.
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">It's Mine</Button>
                      <Button variant="destructive" size="sm">Report</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Savings Opportunity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Based on your spending patterns, you could save approximately ₹8,500 per month by optimizing these expenses:
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span>Reduce food delivery orders</span>
                        <span className="font-semibold text-green-600">₹3,500</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Consolidate subscription services</span>
                        <span className="font-semibold text-green-600">₹2,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Optimize transportation expenses</span>
                        <span className="font-semibold text-green-600">₹3,000</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
                      Create Savings Plan
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>

      {showConsentModal && <ConsentModal />}
    </div>
  );
};
