
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AIRecommendations } from "@/components/AIRecommendations";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  Shield, 
  Target,
  Calendar,
  PiggyBank,
  Home,
  Car,
  User,
  Heart,
  FileText,
  Zap
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';

export const EnhancedDashboard = () => {
  const overviewData = [
    { month: 'Jan', value: 45000 },
    { month: 'Feb', value: 52000 },
    { month: 'Mar', value: 48000 },
    { month: 'Apr', value: 61000 },
    { month: 'May', value: 55000 },
    { month: 'Jun', value: 67000 },
  ];

  const investmentAllocation = [
    { name: 'Mutual Funds', value: 41, color: '#FF6B35' },
    { name: 'Stocks', value: 27, color: '#F7931E' },
    { name: 'Fixed Deposits', value: 18, color: '#FFD23F' },
    { name: 'PPF', value: 14, color: '#06D6A0' },
  ];

  const taxData = [
    { section: '80C', current: 120000, limit: 150000 },
    { section: '80D', current: 15000, limit: 25000 },
    { section: '80G', current: 5000, limit: 50000 },
  ];

  const metrics = [
    {
      title: "Total Investments",
      value: "₹11,00,000",
      change: "+12.5%",
      trend: "up",
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      title: "Active Loans",
      value: "₹33,00,000",
      subtitle: "3 active loans",
      icon: CreditCard,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Insurance Coverage",
      value: "₹1,50,00,000",
      subtitle: "2 active policies",
      icon: Shield,
      color: "text-purple-600",
      bg: "bg-purple-50"
    },
    {
      title: "Credit Score",
      value: "785",
      change: "+15",
      trend: "up",
      icon: Target,
      color: "text-orange-600",
      bg: "bg-orange-50"
    }
  ];

  const upcomingEMIs = [
    { type: 'Home Loan EMI', date: '5th Jun', amount: '₹32,500', icon: Home },
    { type: 'Car Loan EMI', date: '10th Jun', amount: '₹12,800', icon: Car },
    { type: 'Personal Loan EMI', date: '15th Jun', amount: '₹8,500', icon: User },
  ];

  const insuranceRenewals = [
    { type: 'Health Insurance', date: '15th Aug', amount: '₹25,000', icon: Heart },
    { type: 'Car Insurance', date: '22nd Sep', amount: '₹12,000', icon: Car },
    { type: 'Term Insurance', date: '10th Nov', amount: '₹18,500', icon: Shield },
  ];

  const recommendations = [
    {
      title: "Increase your emergency fund",
      description: "Your emergency fund covers only 2 months of expenses. Aim for 6 months.",
      icon: PiggyBank,
      priority: "high"
    },
    {
      title: "Increase term insurance coverage",
      description: "Your current coverage is 10x your annual income. Consider increasing to 15x.",
      icon: Shield,
      priority: "medium"
    },
    {
      title: "Diversify your investments",
      description: "Your portfolio is heavily weighted in stocks. Consider adding more debt funds.",
      icon: TrendingUp,
      priority: "low"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      <AIRecommendations section="overview" />

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          const isPositive = metric.trend === "up";
          
          return (
            <Card key={metric.title} className="bg-white shadow-md hover:shadow-lg transition-shadow border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${metric.bg}`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  {metric.change && (
                    <Badge 
                      variant={isPositive ? "default" : "secondary"}
                      className={`${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} flex items-center gap-1`}
                    >
                      {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {metric.change}
                    </Badge>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
                  <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
                  {metric.subtitle && (
                    <p className="text-sm text-gray-500 mt-1">{metric.subtitle}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Financial Overview Chart */}
        <Card className="bg-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">Financial Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={overviewData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px'
                  }}
                />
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

        {/* Investment Allocation Pie Chart */}
        <Card className="bg-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">Investment Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="60%" height={250}>
                <PieChart>
                  <Pie
                    data={investmentAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {investmentAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {investmentAllocation.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-gray-600">{item.name}</span>
                    <span className="text-sm font-semibold">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Recommendations & Financial Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AI Recommendations */}
        <Card className="bg-white shadow-md">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                AI Recommendations
              </CardTitle>
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                AI Powered
              </Badge>
            </div>
            <p className="text-sm text-gray-600">Personalized suggestions to improve your financial health</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendations.map((rec, index) => {
              const Icon = rec.icon;
              return (
                <div key={index} className="flex items-start space-x-3 p-3 border border-gray-100 rounded-lg hover:bg-gray-50">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Icon className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{rec.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                  </div>
                  <Badge 
                    variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}
                    className="text-xs"
                  >
                    {rec.priority}
                  </Badge>
                </div>
              );
            })}
            <Button className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              View All Recommendations
            </Button>
          </CardContent>
        </Card>

        {/* Financial Health Score */}
        <Card className="bg-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">Financial Health Score</CardTitle>
            <p className="text-sm text-gray-600">Based on your overall financial data</p>
          </CardHeader>
          <CardContent>
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-green-600 mb-2">78</div>
              <Badge className="bg-green-100 text-green-700">Good</Badge>
              <p className="text-sm text-gray-600 mt-2">
                Your score is calculated based on your credit, investments, loans, and insurance coverage.
              </p>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Credit Score</span>
                  <span>785/850</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Debt to Income</span>
                  <span>35%</span>
                </div>
                <Progress value={65} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Insurance Coverage</span>
                  <span>80%</span>
                </div>
                <Progress value={80} className="h-2" />
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">
              View detailed breakdown
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* EMIs and Renewals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming EMIs */}
        <Card className="bg-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Upcoming EMIs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingEMIs.map((emi, index) => {
              const Icon = emi.icon;
              return (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-50 rounded-lg">
                      <Icon className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{emi.type}</div>
                      <div className="text-sm text-gray-600">Due on {emi.date}</div>
                    </div>
                  </div>
                  <div className="font-semibold text-gray-800">{emi.amount}</div>
                </div>
              );
            })}
            <Button variant="outline" className="w-full">
              View All EMIs
            </Button>
          </CardContent>
        </Card>

        {/* Insurance Renewals */}
        <Card className="bg-white shadow-md">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              <Shield className="h-5 w-5 text-purple-600" />
              Insurance Renewals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {insuranceRenewals.map((insurance, index) => {
              const Icon = insurance.icon;
              return (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <Icon className="h-4 w-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{insurance.type}</div>
                      <div className="text-sm text-gray-600">Due on {insurance.date}</div>
                    </div>
                  </div>
                  <div className="font-semibold text-gray-800">{insurance.amount}</div>
                </div>
              );
            })}
            <Button variant="outline" className="w-full">
              View All Policies
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tax Saving Progress */}
      <Card className="bg-white shadow-md">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <FileText className="h-5 w-5 text-green-600" />
            Tax Saving Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {taxData.map((tax, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-800">Section {tax.section}</span>
                  <span className="text-sm text-gray-600">
                    ₹{(tax.current / 1000).toFixed(0)}k / ₹{(tax.limit / 1000).toFixed(0)}k
                  </span>
                </div>
                <Progress value={(tax.current / tax.limit) * 100} className="h-3" />
                <div className="text-xs text-gray-500">
                  Remaining: ₹{((tax.limit - tax.current) / 1000).toFixed(0)}k
                </div>
              </div>
            ))}
          </div>
          <Button className="w-full mt-6 bg-green-600 hover:bg-green-700">
            View Tax Planning
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
