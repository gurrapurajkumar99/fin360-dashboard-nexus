
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  PieChart, 
  BarChart3, 
  IndianRupee,
  Target,
  Plus,
  Link2,
  Sparkles,
  Brain,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  Lightbulb
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

export const InvestmentsPage = () => {
  const [activeTab, setActiveTab] = useState('portfolio');

  const portfolioData = [
    { month: 'Jan', value: 980000 },
    { month: 'Feb', value: 1020000 },
    { month: 'Mar', value: 1050000 },
    { month: 'Apr', value: 1080000 },
    { month: 'May', value: 1100000 },
    { month: 'Jun', value: 1120000 },
  ];

  const allocationData = [
    { name: 'Mutual Funds', value: 320000, percentage: 25, color: '#FF6B35' },
    { name: 'Stocks', value: 256000, percentage: 20, color: '#F7931E' },
    { name: 'Bonds', value: 192000, percentage: 15, color: '#FFD23F' },
    { name: 'F&O', value: 128000, percentage: 10, color: '#06D6A0' },
    { name: 'PMS', value: 160000, percentage: 12.5, color: '#8B5CF6' },
    { name: 'AIF', value: 96000, percentage: 7.5, color: '#EC4899' },
    { name: 'NPS', value: 64000, percentage: 5, color: '#3B82F6' },
    { name: 'Gold/ETFs', value: 64000, percentage: 5, color: '#EAB308' },
  ];

  const aiRecommendations = [
    {
      type: 'rebalance',
      title: 'Portfolio Rebalancing Suggested',
      description: 'Your equity allocation is 5% above target. Consider shifting ₹64,000 to debt instruments for optimal risk-adjusted returns.',
      priority: 'high',
      action: 'Rebalance Now'
    },
    {
      type: 'opportunity',
      title: 'High-Growth Opportunity Detected',
      description: 'Based on your risk profile, Axis Small Cap Fund shows 18% CAGR potential. Consider allocating ₹25,000 monthly via SIP.',
      priority: 'medium',
      action: 'Start SIP'
    },
    {
      type: 'tax',
      title: 'Tax Harvesting Opportunity',
      description: 'You can save ₹15,000 in LTCG tax by booking profits in HDFC Top 100 and reinvesting after 30 days.',
      priority: 'medium',
      action: 'View Strategy'
    },
    {
      type: 'diversify',
      title: 'Sector Diversification Alert',
      description: 'Your portfolio is 40% concentrated in Banking sector. Diversify into IT & Pharma to reduce sectoral risk.',
      priority: 'low',
      action: 'Explore Options'
    }
  ];

  const investments = [
    {
      name: 'SBI Bluechip Fund',
      type: 'Mutual Fund',
      invested: 150000,
      current: 168000,
      returns: 18000,
      returnPercent: 12,
      risk: 'Medium'
    },
    {
      name: 'HDFC Top 100 Fund',
      type: 'Mutual Fund',
      invested: 120000,
      current: 135000,
      returns: 15000,
      returnPercent: 12.5,
      risk: 'Medium'
    },
    {
      name: 'Reliance Industries',
      type: 'Stock',
      invested: 80000,
      current: 92000,
      returns: 12000,
      returnPercent: 15,
      risk: 'High'
    },
    {
      name: 'HDFC Bank FD',
      type: 'Fixed Deposit',
      invested: 200000,
      current: 216000,
      returns: 16000,
      returnPercent: 8,
      risk: 'Low'
    }
  ];

  const sipPlans = [
    {
      fund: 'ICICI Prudential Bluechip Fund',
      monthlyAmount: 5000,
      duration: 24,
      expectedReturns: 12,
      maturityAmount: 150000,
      risk: 'Medium'
    },
    {
      fund: 'Axis Small Cap Fund',
      monthlyAmount: 3000,
      duration: 36,
      expectedReturns: 15,
      maturityAmount: 140000,
      risk: 'High'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Investments</h1>
              <p className="text-gray-600">Track and manage your investment portfolio</p>
            </div>

            {/* Investment Aggregator Card */}
            <Card className="bg-gradient-to-r from-orange-50 to-green-50 border-orange-200 shadow-md mb-6">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-100 rounded-xl">
                      <Link2 className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">Investment Aggregator</h3>
                      <p className="text-gray-600">Connect your Groww, Zerodha, Angel Broking, and Upstox accounts to track all investments in one place.</p>
                    </div>
                  </div>
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    <Link2 className="h-4 w-4 mr-2" />
                    Connect Accounts
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* AI Recommendations Section */}
            <Card className="bg-gradient-to-r from-purple-50 via-indigo-50 to-blue-50 border-purple-200 shadow-md mb-6">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <div className="p-2 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  AI Investment Recommendations
                  <Badge className="bg-purple-100 text-purple-700 ml-2">Powered by AI</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiRecommendations.map((rec, index) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-xl border-l-4 bg-white/70 backdrop-blur-sm ${
                        rec.priority === 'high' ? 'border-l-red-500' : 
                        rec.priority === 'medium' ? 'border-l-orange-500' : 'border-l-green-500'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {rec.type === 'rebalance' && <Brain className="h-4 w-4 text-purple-600" />}
                          {rec.type === 'opportunity' && <ArrowUpRight className="h-4 w-4 text-green-600" />}
                          {rec.type === 'tax' && <CheckCircle2 className="h-4 w-4 text-blue-600" />}
                          {rec.type === 'diversify' && <Lightbulb className="h-4 w-4 text-orange-600" />}
                          <span className="font-semibold text-gray-800 text-sm">{rec.title}</span>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            rec.priority === 'high' ? 'border-red-300 text-red-600' : 
                            rec.priority === 'medium' ? 'border-orange-300 text-orange-600' : 'border-green-300 text-green-600'
                          }`}
                        >
                          {rec.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                      <Button size="sm" variant="outline" className="text-purple-600 border-purple-300 hover:bg-purple-50">
                        {rec.action}
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tabs */}
            <div className="flex gap-4 mb-6 flex-wrap">
              <Button
                variant={activeTab === 'portfolio' ? 'default' : 'outline'}
                onClick={() => setActiveTab('portfolio')}
                className="flex items-center gap-2"
              >
                <PieChart className="h-4 w-4" />
                Portfolio
              </Button>
              <Button
                variant={activeTab === 'sip' ? 'default' : 'outline'}
                onClick={() => setActiveTab('sip')}
                className="flex items-center gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                SIP Plans
              </Button>
              <Button
                variant={activeTab === 'goals' ? 'default' : 'outline'}
                onClick={() => setActiveTab('goals')}
                className="flex items-center gap-2"
              >
                <Target className="h-4 w-4" />
                Investment Goals
              </Button>
            </div>

            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-50 rounded-xl">
                          <IndianRupee className="h-6 w-6 text-green-600" />
                        </div>
                        <Badge className="bg-green-100 text-green-700 flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          +12.5%
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Total Investment</p>
                        <p className="text-2xl font-bold text-gray-800">₹11,20,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 rounded-xl">
                          <TrendingUp className="h-6 w-6 text-blue-600" />
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Current Value</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Current Value</p>
                        <p className="text-2xl font-bold text-gray-800">₹12,61,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-50 rounded-xl">
                          <Target className="h-6 w-6 text-purple-600" />
                        </div>
                        <Badge className="bg-purple-100 text-purple-700">Total Gains</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Total Gains</p>
                        <p className="text-2xl font-bold text-gray-800">₹1,41,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-orange-50 rounded-xl">
                          <BarChart3 className="h-6 w-6 text-orange-600" />
                        </div>
                        <Badge className="bg-orange-100 text-orange-700">Return %</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Overall Returns</p>
                        <p className="text-2xl font-bold text-gray-800">12.59%</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-orange-600" />
                        Portfolio Performance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={portfolioData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                          <XAxis dataKey="month" stroke="#666" />
                          <YAxis stroke="#666" />
                          <Tooltip />
                          <Line 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#FF6B35" 
                            strokeWidth={3}
                            dot={{ fill: '#FF6B35', strokeWidth: 2, r: 4 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
                        <div className="text-center">
                          <p className="text-sm text-gray-600">1M Return</p>
                          <p className="font-semibold text-green-600">+2.4%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">6M Return</p>
                          <p className="font-semibold text-green-600">+8.7%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">1Y Return</p>
                          <p className="font-semibold text-green-600">+14.2%</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <PieChart className="h-5 w-5 text-purple-600" />
                        Asset Allocation
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <ResponsiveContainer width="50%" height={250}>
                          <RechartsPieChart>
                            <Pie
                              data={allocationData}
                              cx="50%"
                              cy="50%"
                              innerRadius={40}
                              outerRadius={90}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {allocationData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </RechartsPieChart>
                        </ResponsiveContainer>
                        <div className="space-y-1.5 flex-1">
                          {allocationData.map((item, index) => (
                            <div key={index} className="flex items-center justify-between text-sm">
                              <div className="flex items-center gap-2">
                                <div 
                                  className="w-2.5 h-2.5 rounded-full" 
                                  style={{ backgroundColor: item.color }}
                                ></div>
                                <span className="text-gray-600">{item.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">{item.percentage}%</span>
                                <span className="text-gray-500 text-xs">₹{(item.value/1000).toFixed(0)}K</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Investment Holdings */}
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Investment Holdings</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {investments.map((investment, index) => (
                        <div key={index} className="border border-gray-100 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-semibold text-gray-800">{investment.name}</h4>
                              <p className="text-sm text-gray-600">{investment.type}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge 
                                variant={investment.risk === 'Low' ? 'secondary' : investment.risk === 'Medium' ? 'default' : 'destructive'}
                              >
                                {investment.risk} Risk
                              </Badge>
                              <Badge 
                                className={`${investment.returnPercent > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} flex items-center gap-1`}
                              >
                                {investment.returnPercent > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                                {investment.returnPercent}%
                              </Badge>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-gray-600">Invested</p>
                              <p className="font-semibold">₹{investment.invested.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Current Value</p>
                              <p className="font-semibold">₹{investment.current.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-600">Returns</p>
                              <p className={`font-semibold ${investment.returns > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                ₹{investment.returns.toLocaleString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <Button variant="outline" size="sm">
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'sip' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800">SIP Plans</h2>
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Start New SIP
                  </Button>
                </div>

                <div className="grid gap-6">
                  {sipPlans.map((sip, index) => (
                    <Card key={index} className="bg-white shadow-md">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-800 text-lg">{sip.fund}</h3>
                            <Badge variant={sip.risk === 'Low' ? 'secondary' : sip.risk === 'Medium' ? 'default' : 'destructive'}>
                              {sip.risk} Risk
                            </Badge>
                          </div>
                          <Button variant="outline" size="sm">
                            Manage SIP
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Monthly Amount</p>
                            <p className="font-semibold">₹{sip.monthlyAmount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Duration</p>
                            <p className="font-semibold">{sip.duration} months</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Expected Returns</p>
                            <p className="font-semibold">{sip.expectedReturns}%</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Maturity Amount</p>
                            <p className="font-semibold">₹{sip.maturityAmount.toLocaleString()}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'goals' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-800">Investment Goals</h2>
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Create New Goal
                  </Button>
                </div>

                <div className="grid gap-6">
                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold text-gray-800 text-lg">Emergency Fund</h3>
                          <p className="text-gray-600">Building emergency fund for 6 months expenses</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Active</Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-600">Target Amount</p>
                          <p className="font-semibold">₹3,00,000</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Current Amount</p>
                          <p className="font-semibold">₹1,50,000</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Target Date</p>
                          <p className="font-semibold">Dec 2024</p>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span>Progress</span>
                          <span>50% Complete</span>
                        </div>
                        <Progress value={50} className="h-2" />
                      </div>

                      <Button variant="outline" className="w-full">
                        View Goal Details
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
