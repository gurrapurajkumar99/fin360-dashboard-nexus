
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Home, 
  Car, 
  User, 
  CreditCard, 
  Calendar,
  IndianRupee,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";

export const LoansPage = () => {
  const [activeTab, setActiveTab] = useState('current');

  const currentLoans = [
    {
      id: 1,
      type: 'Home Loan',
      bank: 'HDFC Bank',
      amount: 2500000,
      outstanding: 1850000,
      emi: 32500,
      tenure: 180,
      completedMonths: 48,
      interestRate: 8.5,
      nextEmi: '5th Jun 2024',
      icon: Home,
      status: 'active'
    },
    {
      id: 2,
      type: 'Car Loan',
      bank: 'ICICI Bank',
      amount: 800000,
      outstanding: 480000,
      emi: 12800,
      tenure: 84,
      completedMonths: 36,
      interestRate: 9.2,
      nextEmi: '10th Jun 2024',
      icon: Car,
      status: 'active'
    },
    {
      id: 3,
      type: 'Personal Loan',
      bank: 'SBI',
      amount: 300000,
      outstanding: 85000,
      emi: 8500,
      tenure: 48,
      completedMonths: 42,
      interestRate: 12.5,
      nextEmi: '15th Jun 2024',
      icon: User,
      status: 'active'
    }
  ];

  const loanOffers = [
    {
      bank: 'Axis Bank',
      type: 'Personal Loan',
      amount: 500000,
      interestRate: 11.5,
      tenure: 60,
      emi: 11000,
      processingFee: 2500,
      preApproved: true
    },
    {
      bank: 'Kotak Mahindra',
      type: 'Gold Loan',
      amount: 200000,
      interestRate: 8.0,
      tenure: 12,
      emi: 17500,
      processingFee: 1000,
      preApproved: false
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
              <h1 className="text-3xl font-bold text-gray-800">Loans</h1>
              <p className="text-gray-600">Manage your loans and explore new offers</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <Button
                variant={activeTab === 'current' ? 'default' : 'outline'}
                onClick={() => setActiveTab('current')}
                className="flex items-center gap-2"
              >
                <CreditCard className="h-4 w-4" />
                Current Loans
              </Button>
              <Button
                variant={activeTab === 'offers' ? 'default' : 'outline'}
                onClick={() => setActiveTab('offers')}
                className="flex items-center gap-2"
              >
                <TrendingUp className="h-4 w-4" />
                Loan Offers
              </Button>
            </div>

            {activeTab === 'current' && (
              <div className="space-y-6">
                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-red-50 rounded-xl">
                          <IndianRupee className="h-6 w-6 text-red-600" />
                        </div>
                        <Badge variant="destructive">Total Outstanding</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Total Outstanding</p>
                        <p className="text-2xl font-bold text-gray-800">₹24,15,000</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-blue-50 rounded-xl">
                          <Calendar className="h-6 w-6 text-blue-600" />
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Monthly EMI</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Total Monthly EMI</p>
                        <p className="text-2xl font-bold text-gray-800">₹53,800</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-50 rounded-xl">
                          <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                        <Badge className="bg-green-100 text-green-700">Active Loans</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Active Loans</p>
                        <p className="text-2xl font-bold text-gray-800">3</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Current Loans List */}
                <div className="space-y-4">
                  {currentLoans.map((loan) => {
                    const Icon = loan.icon;
                    const completionPercentage = (loan.completedMonths / loan.tenure) * 100;
                    
                    return (
                      <Card key={loan.id} className="bg-white shadow-md">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-4">
                              <div className="p-3 bg-orange-50 rounded-xl">
                                <Icon className="h-6 w-6 text-orange-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-800 text-lg">{loan.type}</h3>
                                <p className="text-gray-600">{loan.bank}</p>
                              </div>
                            </div>
                            <Badge className="bg-green-100 text-green-700">
                              {loan.status}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div>
                              <p className="text-sm text-gray-600">Loan Amount</p>
                              <p className="font-semibold">₹{(loan.amount / 100000).toFixed(1)}L</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Outstanding</p>
                              <p className="font-semibold">₹{(loan.outstanding / 100000).toFixed(1)}L</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Monthly EMI</p>
                              <p className="font-semibold">₹{loan.emi.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Interest Rate</p>
                              <p className="font-semibold">{loan.interestRate}%</p>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span>Loan Progress</span>
                              <span>{Math.round(completionPercentage)}% Complete</span>
                            </div>
                            <Progress value={completionPercentage} className="h-2" />
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <AlertCircle className="h-4 w-4" />
                              Next EMI: {loan.nextEmi}
                            </div>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'offers' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Pre-approved Loan Offers</h3>
                  <p className="text-blue-700 text-sm">Based on your credit profile and financial history</p>
                </div>

                <div className="grid gap-6">
                  {loanOffers.map((offer, index) => (
                    <Card key={index} className="bg-white shadow-md">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-800 text-lg">{offer.type}</h3>
                            <p className="text-gray-600">{offer.bank}</p>
                          </div>
                          {offer.preApproved && (
                            <Badge className="bg-green-100 text-green-700">
                              Pre-approved
                            </Badge>
                          )}
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Loan Amount</p>
                            <p className="font-semibold">₹{(offer.amount / 100000).toFixed(1)}L</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Interest Rate</p>
                            <p className="font-semibold">{offer.interestRate}%</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Tenure</p>
                            <p className="font-semibold">{offer.tenure} months</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Monthly EMI</p>
                            <p className="font-semibold">₹{offer.emi.toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600">
                            Processing Fee: ₹{offer.processingFee.toLocaleString()}
                          </p>
                          <Button className="bg-orange-500 hover:bg-orange-600">
                            Apply Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
