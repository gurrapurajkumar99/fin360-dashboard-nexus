
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  Heart, 
  Car, 
  AlertCircle,
  Calendar,
  Plus,
  Eye,
  Zap,
  IndianRupee
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";
import { useLanguage } from '@/contexts/LanguageContext';

export const InsurancePage = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('policies');

  const insurancePolicies = [
    {
      type: t('insurance.termLife'),
      provider: 'HDFC Life - Click 2 Protect',
      coverage: '₹1,00,00,000',
      premium: '₹18,500/year',
      renewalDate: '10 Nov 2025',
      icon: Shield
    },
    {
      type: t('insurance.health'),
      provider: 'Star Health - Family Floater',
      coverage: '₹10,00,000',
      premium: '₹25,000/year',
      renewalDate: '15 Aug 2025',
      icon: Heart
    },
    {
      type: t('insurance.car'),
      provider: 'ICICI Lombard - Comprehensive',
      coverage: '₹8,00,000',
      premium: '₹12,000/year',
      renewalDate: '22 Sep 2025',
      icon: Car
    }
  ];

  const claimsHistory = [
    {
      type: 'Health Insurance Claim',
      claimId: 'STAR/H/2024/12345',
      status: 'Approved',
      date: '10 Jan 2025',
      amount: '₹85,000',
      provider: 'Apollo Hospitals'
    },
    {
      type: 'Car Insurance Claim',
      claimId: 'ICICI/M/2024/67890',
      status: 'Processing',
      date: '5 Mar 2025',
      amount: '₹35,000 (estimated)',
      provider: 'Authorized Service Center'
    }
  ];

  const recommendations = [
    {
      title: "Health Insurance Coverage",
      description: "Your current coverage of ₹10 lakhs may be insufficient for a family of 4. Consider increasing to ₹20 lakhs.",
      priority: "high"
    },
    {
      title: "Critical Illness Cover",
      description: "You don't have a dedicated critical illness policy. Consider adding one with at least ₹25 lakhs coverage.",
      priority: "medium"
    },
    {
      title: "Term Insurance",
      description: "Your term insurance coverage is adequate at 15x your annual income.",
      priority: "low"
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
              <h1 className="text-3xl font-bold text-gray-800">{t('insurance.title')}</h1>
              <p className="text-gray-600">{t('insurance.subtitle')}</p>
            </div>

            <AIRecommendations section="insurance" />

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <Button
                variant={activeTab === 'policies' ? 'default' : 'outline'}
                onClick={() => setActiveTab('policies')}
              >
                {t('insurance.activePolicies')}
              </Button>
              <Button
                variant={activeTab === 'recommendations' ? 'default' : 'outline'}
                onClick={() => setActiveTab('recommendations')}
              >
                {t('insurance.recommendations')}
              </Button>
              <Button
                variant={activeTab === 'claims' ? 'default' : 'outline'}
                onClick={() => setActiveTab('claims')}
              >
                {t('insurance.claimsHistory')}
              </Button>
            </div>

            {activeTab === 'policies' && (
              <div className="space-y-6">
                {/* Policy Cards */}
                <div className="space-y-4">
                  {insurancePolicies.map((policy, index) => {
                    const Icon = policy.icon;
                    return (
                      <Card key={index} className="bg-white shadow-md">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="p-3 bg-blue-50 rounded-xl">
                                <Icon className="h-6 w-6 text-blue-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-800">{policy.type}</h3>
                                <p className="text-gray-600">{policy.provider}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-800">{t('insurance.coverage')}: {policy.coverage}</p>
                              <p className="text-sm text-gray-600">{t('insurance.premium')}: {policy.premium}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Calendar className="h-4 w-4 text-orange-600" />
                                <span className="text-sm text-gray-600">{t('insurance.renewalDate')}: {policy.renewalDate}</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-1" />
                              {t('common.view')}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>

                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  <Plus className="h-4 w-4 mr-2" />
                  {t('insurance.addPolicy')}
                </Button>
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      {t('insurance.analysis')}
                    </CardTitle>
                    <p className="text-gray-600">Recommendations based on your profile</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recommendations.map((rec, index) => (
                      <div key={index} className="p-4 border border-gray-100 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium text-gray-800">{rec.title}</h4>
                            <p className="text-sm text-gray-600 mt-1">{rec.description}</p>
                          </div>
                          <Badge 
                            variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}
                          >
                            {rec.priority}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm" className="mt-3">
                          {t('insurance.exploreOptions')}
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'claims' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>{t('insurance.claimsHistory')}</CardTitle>
                    <p className="text-gray-600">Your recent insurance claims</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {claimsHistory.map((claim, index) => (
                      <div key={index} className="p-4 border border-gray-100 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium text-gray-800">{claim.type}</h4>
                            <p className="text-sm text-gray-600">Claim ID: {claim.claimId}</p>
                            <p className="text-sm text-gray-600">Date: {claim.date}</p>
                            <p className="text-sm text-gray-600">Amount: {claim.amount}</p>
                            <p className="text-sm text-gray-600">Provider: {claim.provider}</p>
                          </div>
                          <Badge 
                            variant={claim.status === 'Approved' ? 'default' : 'secondary'}
                            className={claim.status === 'Approved' ? 'bg-green-100 text-green-700' : ''}
                          >
                            {claim.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full">
                      {t('insurance.viewAllClaims')}
                    </Button>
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
