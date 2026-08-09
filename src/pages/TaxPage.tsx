
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Calculator, 
  Calendar,
  TrendingUp,
  IndianRupee
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";

export const TaxPage = () => {
  const taxSections = [
    {
      section: '80C',
      description: 'Life Insurance, PPF, ELSS, Home Loan Principal',
      current: 120000,
      limit: 150000,
      remaining: 30000
    },
    {
      section: '80D',
      description: 'Health Insurance Premium',
      current: 15000,
      limit: 25000,
      remaining: 10000
    },
    {
      section: '80G',
      description: 'Donations to Charity',
      current: 5000,
      limit: 50000,
      remaining: 45000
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
              <h1 className="text-3xl font-bold text-gray-800">Tax Planning</h1>
              <p className="text-gray-600">Plan and optimize your tax savings</p>
            </div>

            <AIRecommendations section="tax" />

            {/* Tax Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card className="bg-white shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-green-50 rounded-xl">
                      <IndianRupee className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Total Tax Saved</p>
                    <p className="text-2xl font-bold text-gray-800">₹42,000</p>
                    <p className="text-sm text-gray-600">This financial year</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-blue-50 rounded-xl">
                      <TrendingUp className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Potential Savings</p>
                    <p className="text-2xl font-bold text-gray-800">₹25,500</p>
                    <p className="text-sm text-gray-600">Additional savings possible</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-orange-50 rounded-xl">
                      <Calendar className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">Days Remaining</p>
                    <p className="text-2xl font-bold text-gray-800">85</p>
                    <p className="text-sm text-gray-600">For FY 2024-25</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Tax Sections Progress */}
            <Card className="bg-white shadow-md mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-green-600" />
                  Tax Saving Progress
                </CardTitle>
                <p className="text-gray-600">Track your investments across different tax-saving sections</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {taxSections.map((section, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-semibold text-gray-800">Section {section.section}</span>
                          <p className="text-sm text-gray-600">{section.description}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-sm text-gray-600">
                            ₹{(section.current / 1000).toFixed(0)}k / ₹{(section.limit / 1000).toFixed(0)}k
                          </span>
                        </div>
                      </div>
                      <Progress value={(section.current / section.limit) * 100} className="h-3" />
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                          Invested: ₹{section.current.toLocaleString()}
                        </span>
                        <span className="text-orange-600">
                          Remaining: ₹{section.remaining.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6 bg-green-600 hover:bg-green-700">
                  Optimize Tax Planning
                </Button>
              </CardContent>
            </Card>

            {/* Tax Documents */}
            <Card className="bg-white shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Tax Documents
                </CardTitle>
                <p className="text-gray-600">Important documents for tax filing</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Form 16</h4>
                    <p className="text-sm text-gray-600 mb-3">TDS certificate from employer</p>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">80C Certificates</h4>
                    <p className="text-sm text-gray-600 mb-3">Investment proofs for tax saving</p>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Capital Gains Statement</h4>
                    <p className="text-sm text-gray-600 mb-3">Investment gains and losses</p>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Interest Certificate</h4>
                    <p className="text-sm text-gray-600 mb-3">Bank interest earned</p>
                    <Button variant="outline" size="sm">Download</Button>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">
                  Start Tax Filing
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
