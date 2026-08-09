
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar,
  Filter,
  FileText,
  PieChart,
  Plus
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";
import { useLanguage } from '@/contexts/LanguageContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

export const ReportsPage = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');

  const monthlyData = [
    { month: 'Jan', income: 75000, expenses: 50000, savings: 25000 },
    { month: 'Feb', income: 78000, expenses: 52000, savings: 26000 },
    { month: 'Mar', income: 80000, expenses: 48000, savings: 32000 },
    { month: 'Apr', income: 82000, expenses: 55000, savings: 27000 },
    { month: 'May', income: 85000, expenses: 50000, savings: 35000 },
    { month: 'Jun', income: 88000, expenses: 53000, savings: 35000 }
  ];

  const expenseData = [
    { name: 'Food & Dining', value: 15000, color: '#FF6B35' },
    { name: 'Shopping', value: 12000, color: '#F7931E' },
    { name: 'Transportation', value: 8000, color: '#FFD23F' },
    { name: 'Utilities', value: 6000, color: '#06D6A0' },
    { name: 'Entertainment', value: 5000, color: '#118AB2' },
    { name: 'Others', value: 4000, color: '#073B4C' }
  ];

  const investmentData = [
    { month: 'Jan', mutualFunds: 45000, stocks: 30000, fixedDeposits: 25000 },
    { month: 'Feb', mutualFunds: 48000, stocks: 32000, fixedDeposits: 25000 },
    { month: 'Mar', mutualFunds: 52000, stocks: 35000, fixedDeposits: 26000 },
    { month: 'Apr', mutualFunds: 55000, stocks: 38000, fixedDeposits: 27000 },
    { month: 'May', mutualFunds: 58000, stocks: 40000, fixedDeposits: 28000 },
    { month: 'Jun', mutualFunds: 62000, stocks: 43000, fixedDeposits: 29000 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">{t('reports.title')}</h1>
              <p className="text-gray-600">{t('reports.subtitle')}</p>
            </div>

            <AIRecommendations section="reports" />

            {/* Action Buttons */}
            <div className="flex gap-4 mb-6">
              <Button className="bg-orange-500 hover:bg-orange-600">
                <Plus className="h-4 w-4 mr-2" />
                {t('reports.generateReport')}
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                {t('reports.downloadReport')}
              </Button>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                {t('reports.period')}
              </Button>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <Button
                variant={activeTab === 'overview' ? 'default' : 'outline'}
                onClick={() => setActiveTab('overview')}
                className="flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Overview
              </Button>
              <Button
                variant={activeTab === 'income' ? 'default' : 'outline'}
                onClick={() => setActiveTab('income')}
              >
                {t('reports.incomeReport')}
              </Button>
              <Button
                variant={activeTab === 'expenses' ? 'default' : 'outline'}
                onClick={() => setActiveTab('expenses')}
              >
                {t('reports.expenseReport')}
              </Button>
              <Button
                variant={activeTab === 'investments' ? 'default' : 'outline'}
                onClick={() => setActiveTab('investments')}
              >
                {t('reports.investmentReport')}
              </Button>
              <Button
                variant={activeTab === 'tax' ? 'default' : 'outline'}
                onClick={() => setActiveTab('tax')}
              >
                {t('reports.taxReport')}
              </Button>
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-50 rounded-xl">
                          <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                        <Badge className="bg-green-100 text-green-700">+12%</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Total Income</p>
                        <p className="text-2xl font-bold text-gray-800">₹5,10,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-red-50 rounded-xl">
                          <BarChart3 className="h-6 w-6 text-red-600" />
                        </div>
                        <Badge className="bg-red-100 text-red-700">+8%</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Total Expenses</p>
                        <p className="text-2xl font-bold text-gray-800">₹3,08,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 rounded-xl">
                          <PieChart className="h-6 w-6 text-blue-600" />
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">+15%</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Net Savings</p>
                        <p className="text-2xl font-bold text-gray-800">₹2,02,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-50 rounded-xl">
                          <FileText className="h-6 w-6 text-purple-600" />
                        </div>
                        <Badge className="bg-purple-100 text-purple-700">39.6%</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Savings Rate</p>
                        <p className="text-2xl font-bold text-gray-800">39.6%</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>Monthly Financial Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={monthlyData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                          <Bar dataKey="income" fill="#06D6A0" name="Income" />
                          <Bar dataKey="expenses" fill="#FF6B35" name="Expenses" />
                          <Bar dataKey="savings" fill="#118AB2" name="Savings" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>Expense Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <RechartsPieChart>
                          <Pie
                            data={expenseData}
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {expenseData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                        </RechartsPieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'income' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>{t('reports.incomeReport')}</CardTitle>
                    <p className="text-gray-600">Your income trends over the last 6 months</p>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <LineChart data={monthlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                        <Line type="monotone" dataKey="income" stroke="#06D6A0" strokeWidth={3} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'expenses' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>{t('reports.expenseReport')}</CardTitle>
                    <p className="text-gray-600">Detailed breakdown of your monthly expenses</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={monthlyData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="month" />
                          <YAxis />
                          <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                          <Line type="monotone" dataKey="expenses" stroke="#FF6B35" strokeWidth={3} />
                        </LineChart>
                      </ResponsiveContainer>
                      
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Expense Categories</h3>
                        {expenseData.map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div 
                                className="w-4 h-4 rounded-full" 
                                style={{ backgroundColor: item.color }}
                              ></div>
                              <span className="font-medium">{item.name}</span>
                            </div>
                            <span className="font-semibold">₹{item.value.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'investments' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>{t('reports.investmentReport')}</CardTitle>
                    <p className="text-gray-600">Your investment portfolio performance</p>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={400}>
                      <BarChart data={investmentData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                        <Bar dataKey="mutualFunds" fill="#FF6B35" name="Mutual Funds" />
                        <Bar dataKey="stocks" fill="#F7931E" name="Stocks" />
                        <Bar dataKey="fixedDeposits" fill="#06D6A0" name="Fixed Deposits" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'tax' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>{t('reports.taxReport')}</CardTitle>
                    <p className="text-gray-600">Your tax calculations and deductions for FY 2024-25</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Tax Summary</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                            <span>Gross Total Income</span>
                            <span className="font-semibold">₹10,20,000</span>
                          </div>
                          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                            <span>Total Deductions</span>
                            <span className="font-semibold text-green-600">₹1,50,000</span>
                          </div>
                          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                            <span>Taxable Income</span>
                            <span className="font-semibold">₹8,70,000</span>
                          </div>
                          <div className="flex justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                            <span>Tax Payable</span>
                            <span className="font-semibold text-orange-600">₹87,000</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <h3 className="font-semibold text-lg">Deductions Claimed</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                            <span>80C Deductions</span>
                            <span className="font-semibold">₹1,50,000</span>
                          </div>
                          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                            <span>80D Health Insurance</span>
                            <span className="font-semibold">₹25,000</span>
                          </div>
                          <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                            <span>HRA Exemption</span>
                            <span className="font-semibold">₹2,40,000</span>
                          </div>
                        </div>
                      </div>
                    </div>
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
