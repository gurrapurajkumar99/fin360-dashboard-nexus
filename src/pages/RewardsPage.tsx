
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, 
  Star, 
  Gift, 
  Target,
  Calendar,
  Award,
  Zap,
  TrendingUp
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";

export const RewardsPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const achievements = [
    {
      title: 'Budget Master',
      description: 'Stayed within budget for 3 consecutive months',
      points: 500,
      completedDate: 'May 1, 2025',
      icon: Target
    },
    {
      title: 'Savings Champion',
      description: 'Saved more than 30% of income for 2 months',
      points: 750,
      completedDate: 'April 15, 2025',
      icon: TrendingUp
    },
    {
      title: 'Investment Guru',
      description: 'Started 3 different investment SIPs',
      points: 1000,
      completedDate: 'March 20, 2025',
      icon: Trophy
    }
  ];

  const rewards = [
    {
      title: 'Amazon Gift Card',
      description: '₹500 Amazon Gift Card',
      points: 2000,
      type: 'gift-card'
    },
    {
      title: 'Movie Tickets',
      description: '2 PVR Cinema Tickets',
      points: 1500,
      type: 'entertainment'
    },
    {
      title: 'Premium Credit Report',
      description: 'Detailed credit analysis with expert recommendations',
      points: 3000,
      type: 'financial'
    }
  ];

  const creditTips = [
    {
      title: 'Pay Bills on Time',
      description: 'Payment history accounts for 35% of your credit score. Set up auto-pay to never miss a payment.',
      impact: 'High Impact'
    },
    {
      title: 'Keep Credit Utilization Low',
      description: 'Use less than 30% of your available credit limit across all cards.',
      impact: 'High Impact'
    },
    {
      title: 'Don\'t Close Old Cards',
      description: 'Length of credit history affects your score. Keep old cards active with small purchases.',
      impact: 'Medium Impact'
    },
    {
      title: 'Monitor Your Credit Report',
      description: 'Check your credit report regularly for errors and dispute any inaccuracies.',
      impact: 'Medium Impact'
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
              <h1 className="text-3xl font-bold text-gray-800">Rewards & Achievements</h1>
              <p className="text-gray-600">Track your financial progress and earn rewards for good financial habits</p>
            </div>

            <AIRecommendations section="rewards" />

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              <Button
                variant={activeTab === 'overview' ? 'default' : 'outline'}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </Button>
              <Button
                variant={activeTab === 'achievements' ? 'default' : 'outline'}
                onClick={() => setActiveTab('achievements')}
              >
                Achievements
              </Button>
              <Button
                variant={activeTab === 'rewards' ? 'default' : 'outline'}
                onClick={() => setActiveTab('rewards')}
              >
                Rewards Catalog
              </Button>
              <Button
                variant={activeTab === 'tips' ? 'default' : 'outline'}
                onClick={() => setActiveTab('tips')}
              >
                Credit Building Tips
              </Button>
            </div>

            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-yellow-50 rounded-xl">
                          <Star className="h-6 w-6 text-yellow-600" />
                        </div>
                        <Button variant="outline" size="sm">Redeem Points</Button>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Rewards Points</p>
                        <p className="text-3xl font-bold text-gray-800">2450</p>
                        <p className="text-sm text-gray-600">You've earned 450 points in the last 30 days</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-50 rounded-xl">
                          <Trophy className="h-6 w-6 text-purple-600" />
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-700">Gold</Badge>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Rewards Level</p>
                        <p className="text-2xl font-bold text-gray-800">Gold</p>
                        <p className="text-sm text-gray-600">550 points to Platinum</p>
                        <Progress value={81} className="h-2 mt-2" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-green-50 rounded-xl">
                          <Calendar className="h-6 w-6 text-green-600" />
                        </div>
                        <Button variant="ghost" size="sm">View Streak History</Button>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Daily Streak</p>
                        <p className="text-3xl font-bold text-gray-800">28 Days</p>
                        <p className="text-sm text-gray-600">You've logged in for 28 consecutive days</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Level Benefits */}
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Level Benefits</CardTitle>
                    <p className="text-gray-600">Benefits for your current Gold level</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3">Gold Level - Your current level</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                          <li>• All Silver benefits</li>
                          <li>• Weekly credit score updates</li>
                          <li>• 10% bonus on earned points</li>
                          <li>• Priority customer support</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-3">Next Level: Platinum</h4>
                        <p className="text-sm text-gray-600 mb-2">Earn 550 more points to unlock these additional benefits:</p>
                        <ul className="space-y-2 text-sm text-gray-600">
                          <li>• All Gold benefits</li>
                          <li>• Daily credit score updates</li>
                          <li>• 25% bonus on earned points</li>
                          <li>• Exclusive financial webinars</li>
                          <li>• Dedicated financial advisor</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Recent Achievements</CardTitle>
                    <p className="text-gray-600">Your latest financial milestones</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {achievements.map((achievement, index) => {
                      const Icon = achievement.icon;
                      return (
                        <div key={index} className="flex items-start space-x-4 p-4 border border-gray-100 rounded-lg">
                          <div className="p-3 bg-green-50 rounded-xl">
                            <Icon className="h-6 w-6 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800">{achievement.title}</h4>
                            <p className="text-gray-600 text-sm mt-1">{achievement.description}</p>
                            <p className="text-xs text-gray-500 mt-2">Completed on {achievement.completedDate}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-700">
                            +{achievement.points} points
                          </Badge>
                        </div>
                      );
                    })}
                    <Button variant="outline" className="w-full">
                      View All Achievements
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'rewards' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Featured Rewards</CardTitle>
                    <p className="text-gray-600">Popular items you can redeem with your points</p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {rewards.map((reward, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="p-3 bg-orange-50 rounded-xl">
                              <Gift className="h-6 w-6 text-orange-600" />
                            </div>
                            <Badge variant="secondary">{reward.points} points</Badge>
                          </div>
                          <h4 className="font-semibold text-gray-800 mb-2">{reward.title}</h4>
                          <p className="text-sm text-gray-600 mb-4">{reward.description}</p>
                          <Button 
                            className="w-full" 
                            variant={2450 >= reward.points ? "default" : "outline"}
                            disabled={2450 < reward.points}
                          >
                            {2450 >= reward.points ? "Redeem" : "Need more points"}
                          </Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-6">
                      View All Rewards
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'tips' && (
              <div className="space-y-6">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-blue-600" />
                      Credit Building Tips
                    </CardTitle>
                    <p className="text-gray-600">Expert advice to improve your credit score</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {creditTips.map((tip, index) => (
                      <div key={index} className="p-4 border border-gray-100 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800 mb-2">{tip.title}</h4>
                            <p className="text-sm text-gray-600">{tip.description}</p>
                          </div>
                          <Badge 
                            variant={tip.impact === 'High Impact' ? 'destructive' : 'default'}
                            className="ml-4"
                          >
                            {tip.impact}
                          </Badge>
                        </div>
                      </div>
                    ))}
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
