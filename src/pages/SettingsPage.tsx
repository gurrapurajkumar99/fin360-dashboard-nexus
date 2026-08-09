
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  User, 
  Bell, 
  Shield, 
  Smartphone,
  Globe,
  CreditCard,
  Eye,
  EyeOff,
  Crown
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { PlusMembership } from "@/components/PlusMembership";

export const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
              <p className="text-gray-600">Manage your account preferences and security settings</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Settings Navigation */}
              <div className="lg:col-span-1">
                <Card className="bg-white shadow-md">
                  <CardContent className="p-4">
                    <nav className="space-y-2">
                      <Button
                        variant={activeTab === 'profile' ? 'default' : 'ghost'}
                        className="w-full justify-start"
                        onClick={() => setActiveTab('profile')}
                      >
                        <User className="h-4 w-4 mr-2" />
                        Profile
                      </Button>
                      <Button
                        variant={activeTab === 'security' ? 'default' : 'ghost'}
                        className="w-full justify-start"
                        onClick={() => setActiveTab('security')}
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        Security
                      </Button>
                      <Button
                        variant={activeTab === 'notifications' ? 'default' : 'ghost'}
                        className="w-full justify-start"
                        onClick={() => setActiveTab('notifications')}
                      >
                        <Bell className="h-4 w-4 mr-2" />
                        Notifications
                      </Button>
                      <Button
                        variant={activeTab === 'preferences' ? 'default' : 'ghost'}
                        className="w-full justify-start"
                        onClick={() => setActiveTab('preferences')}
                      >
                        <Globe className="h-4 w-4 mr-2" />
                        Preferences
                      </Button>
                      <Button
                        variant={activeTab === 'membership' ? 'default' : 'ghost'}
                        className="w-full justify-start"
                        onClick={() => setActiveTab('membership')}
                      >
                        <Crown className="h-4 w-4 mr-2" />
                        Plus Membership
                      </Button>
                    </nav>
                  </CardContent>
                </Card>
              </div>

              {/* Settings Content */}
              <div className="lg:col-span-3">
                {activeTab === 'membership' && <PlusMembership />}

                {activeTab === 'profile' && (
                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>Profile Information</CardTitle>
                      <p className="text-gray-600">Update your personal information</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name</Label>
                          <Input id="firstName" defaultValue="John" />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input id="lastName" defaultValue="Doe" />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue="john.doe@example.com" />
                      </div>
                      <div>
                        <Label htmlFor="phone">Mobile Number</Label>
                        <Input id="phone" type="tel" defaultValue="+91 9876543210" />
                      </div>
                      <div>
                        <Label htmlFor="pan">PAN Number</Label>
                        <Input id="pan" defaultValue="ABCDE1234F" />
                      </div>
                      <Button className="bg-orange-500 hover:bg-orange-600">
                        Save Changes
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {activeTab === 'security' && (
                  <div className="space-y-6">
                    <Card className="bg-white shadow-md">
                      <CardHeader>
                        <CardTitle>Password & Security</CardTitle>
                        <p className="text-gray-600">Manage your account security</p>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div>
                          <Label htmlFor="currentPassword">Current Password</Label>
                          <div className="relative">
                            <Input 
                              id="currentPassword" 
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter current password"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              className="absolute right-0 top-0 h-full px-3"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="newPassword">New Password</Label>
                          <Input id="newPassword" type="password" placeholder="Enter new password" />
                        </div>
                        <div>
                          <Label htmlFor="confirmPassword">Confirm New Password</Label>
                          <Input id="confirmPassword" type="password" placeholder="Confirm new password" />
                        </div>
                        <Button className="bg-orange-500 hover:bg-orange-600">
                          Update Password
                        </Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-white shadow-md">
                      <CardHeader>
                        <CardTitle>Two-Factor Authentication</CardTitle>
                        <p className="text-gray-600">Add an extra layer of security to your account</p>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Smartphone className="h-5 w-5 text-gray-600" />
                            <div>
                              <p className="font-medium">SMS Authentication</p>
                              <p className="text-sm text-gray-600">Receive codes via SMS</p>
                            </div>
                          </div>
                          <Switch />
                        </div>
                        <Button variant="outline" className="w-full">
                          Configure 2FA
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>Notification Preferences</CardTitle>
                      <p className="text-gray-600">Choose what notifications you want to receive</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">EMI Reminders</p>
                            <p className="text-sm text-gray-600">Get notified before EMI due dates</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Investment Updates</p>
                            <p className="text-sm text-gray-600">Receive updates on your investments</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Credit Score Alerts</p>
                            <p className="text-sm text-gray-600">Notifications when your credit score changes</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Promotional Offers</p>
                            <p className="text-sm text-gray-600">Receive offers and promotions</p>
                          </div>
                          <Switch />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Weekly Summary</p>
                            <p className="text-sm text-gray-600">Weekly financial summary report</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </div>
                      <Button className="bg-orange-500 hover:bg-orange-600">
                        Save Preferences
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {activeTab === 'preferences' && (
                  <Card className="bg-white shadow-md">
                    <CardHeader>
                      <CardTitle>App Preferences</CardTitle>
                      <p className="text-gray-600">Customize your Fin360 experience</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <Label htmlFor="language">Language</Label>
                        <select className="w-full p-3 border border-gray-300 rounded-lg mt-1">
                          <option>English</option>
                          <option>हिंदी</option>
                          <option>मराठी</option>
                          <option>বাংলা</option>
                          <option>ગુજરાતી</option>
                          <option>தமிழ்</option>
                          <option>తెలుగు</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="currency">Currency</Label>
                        <select className="w-full p-3 border border-gray-300 rounded-lg mt-1">
                          <option>Indian Rupee (₹)</option>
                          <option>US Dollar ($)</option>
                          <option>Euro (€)</option>
                        </select>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Dark Mode</p>
                          <p className="text-sm text-gray-600">Switch to dark theme</p>
                        </div>
                        <Switch />
                      </div>
                      <Button className="bg-orange-500 hover:bg-orange-600">
                        Save Preferences
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
