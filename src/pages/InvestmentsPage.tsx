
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
  Link2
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
    { name: 'Mutual Funds', value: 460000, percentage: 41, color: '#FF6B35' },
    { name: 'Stocks', value: 302400, percentage: 27, color: '#F7931E' },
    { name: 'Fixed Deposits', value: 201600, percentage: 18, color: '#FFD23F' },
    { name: 'PPF', value: 156800, percentage: 14, color: '#06D6A0' },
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

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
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
                      <CardTitle>Portfolio Performance</CardTitle>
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
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>Asset Allocation</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <ResponsiveContainer width="60%" height={250}>
                          <RechartsPieChart>
                            <Pie
                              data={allocationData}
                              cx="50%"
                              cy="50%"
                              innerRadius={40}
                              outerRadius={100}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {allocationData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </RechartsPieChart>
                        </ResponsiveContainer>
                        <div className="space-y-2">
                          {allocationData.map((item, index) => (
                            <div key={index} className="flex items-center space-x-2">
                              <div 
                                className="w-3 h-3 rounded-full" 
                                style={{ backgroundColor: item.color }}
                              ></div>
                              <span className="text-sm text-gray-600">{item.name}</span>
                              <span className="text-sm font-semibold">{item.percentage}%</span>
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
