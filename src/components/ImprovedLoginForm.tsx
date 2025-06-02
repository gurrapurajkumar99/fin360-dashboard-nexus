
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Shield, Smartphone, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ImprovedLoginForm = () => {
  const [loginMethod, setLoginMethod] = useState<'mobile' | 'pan'>('mobile');
  const [step, setStep] = useState<'credentials' | 'otp'>('credentials');
  const [credentials, setCredentials] = useState({
    mobile: '',
    pan: '',
    password: ''
  });
  const [otp, setOtp] = useState('');
  const [usePassword, setUsePassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    if (usePassword) {
      // Direct login with password
      setTimeout(() => {
        localStorage.setItem('fin360_authenticated', 'true');
        navigate('/dashboard');
      }, 1500);
    } else {
      // Send OTP
      setTimeout(() => {
        setIsLoading(false);
        setStep('otp');
      }, 2000);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('fin360_authenticated', 'true');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm border-0 shadow-xl">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Welcome back to Fin360
          </CardTitle>
          <p className="text-gray-600">
            Sign in to access your financial dashboard
          </p>
        </CardHeader>
        
        <CardContent>
          {step === 'credentials' && (
            <>
              {/* Login method toggle */}
              <div className="flex gap-2 mb-6">
                <Button
                  type="button"
                  variant={loginMethod === 'mobile' ? 'default' : 'outline'}
                  className="flex-1"
                  onClick={() => setLoginMethod('mobile')}
                >
                  <Smartphone className="h-4 w-4 mr-2" />
                  Mobile
                </Button>
                <Button
                  type="button"
                  variant={loginMethod === 'pan' ? 'default' : 'outline'}
                  className="flex-1"
                  onClick={() => setLoginMethod('pan')}
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  PAN Card
                </Button>
              </div>

              <form onSubmit={handleCredentialsSubmit} className="space-y-4">
                {loginMethod === 'mobile' ? (
                  <div>
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="Enter your mobile number"
                      value={credentials.mobile}
                      onChange={(e) => setCredentials({...credentials, mobile: e.target.value})}
                      className="mt-1"
                      required
                    />
                  </div>
                ) : (
                  <div>
                    <Label htmlFor="pan">PAN Number</Label>
                    <Input
                      id="pan"
                      type="text"
                      placeholder="ABCDE1234F"
                      value={credentials.pan}
                      onChange={(e) => setCredentials({...credentials, pan: e.target.value.toUpperCase()})}
                      className="mt-1"
                      maxLength={10}
                      required
                    />
                  </div>
                )}

                {/* Password or OTP option */}
                <div className="flex items-center justify-between">
                  <Label>Authentication Method</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setUsePassword(!usePassword)}
                  >
                    {usePassword ? 'Use OTP instead' : 'Use Password instead'}
                  </Button>
                </div>

                {usePassword && (
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={credentials.password}
                      onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                      className="mt-1"
                      required
                    />
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-orange-500 to-green-600"
                  disabled={isLoading}
                >
                  {isLoading ? (usePassword ? 'Signing in...' : 'Sending OTP...') : (usePassword ? 'Sign In' : 'Send OTP')}
                </Button>

                <p className="text-center text-sm text-gray-600">
                  Don't have an account?{' '}
                  <button 
                    type="button"
                    onClick={() => navigate('/register')}
                    className="text-orange-600 hover:underline font-medium"
                  >
                    Create account
                  </button>
                </p>
              </form>
            </>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div>
                <Label htmlFor="otp">Enter OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="mt-1"
                  maxLength={6}
                  required
                />
                <p className="text-sm text-gray-600 mt-1">
                  OTP sent to {loginMethod === 'mobile' ? credentials.mobile : 'mobile linked with PAN'}
                </p>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-orange-500 to-green-600"
                disabled={isLoading || otp.length !== 6}
              >
                {isLoading ? 'Verifying...' : 'Verify & Sign In'}
              </Button>
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full"
                onClick={() => setStep('credentials')}
              >
                Back to login
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
