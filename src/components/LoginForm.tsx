
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Shield, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const LoginForm = () => {
  const [step, setStep] = useState<'pan' | 'otp' | 'consent'>('pan');
  const [panNumber, setPanNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handlePanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call for OTP generation
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 2000);
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      setStep('consent');
    }, 1500);
  };

  const handleConsentAccept = () => {
    // Simulate login success - redirect to dashboard
    localStorage.setItem('fin360_authenticated', 'true');
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-secondary/20 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card/80 backdrop-blur-md border border-border/50 shadow-elegant">
        <CardHeader className="text-center">
          <div className="relative w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4 shadow-glow">
            <Shield className="h-6 w-6 text-white" />
            <div className="absolute inset-0 bg-gradient-primary rounded-xl opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
          </div>
          <CardTitle className="text-2xl font-bold gradient-text">
            Welcome to Finance 360°
          </CardTitle>
          <p className="text-muted-foreground">
            Your complete financial overview in one secure place
          </p>
        </CardHeader>
        
        <CardContent>
          {step === 'pan' && (
            <form onSubmit={handlePanSubmit} className="space-y-4">
              <div>
                <Label htmlFor="pan">PAN Number</Label>
                <Input
                  id="pan"
                  type="text"
                  placeholder="ABCDE1234F"
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  className="mt-1"
                  maxLength={10}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                disabled={isLoading || panNumber.length !== 10}
              >
                {isLoading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                We use bank-grade security to protect your data
              </p>
            </form>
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
                <p className="text-sm text-slate-600 mt-1">
                  OTP sent to mobile number linked with PAN: {panNumber}
                </p>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300"
                disabled={isLoading || otp.length !== 6}
              >
                {isLoading ? 'Verifying...' : 'Verify OTP'}
              </Button>
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full"
                onClick={() => setStep('pan')}
              >
                Change PAN Number
              </Button>
            </form>
          )}

          {step === 'consent' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <Lock className="h-5 w-5 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-slate-800">Data Consent Required</h3>
                  <p className="text-sm text-slate-600">
                    We need your permission to fetch financial data securely
                  </p>
                </div>
              </div>
              
              <div className="space-y-3 text-sm text-slate-700">
                <p className="font-medium">We will access:</p>
                <ul className="space-y-1 ml-4">
                  <li>• Bank account information</li>
                  <li>• Investment portfolio details</li>
                  <li>• Insurance policies</li>
                  <li>• Credit score data</li>
                  <li>• Loan information</li>
                </ul>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={handleConsentAccept}
                  className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                >
                  I Agree
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setStep('pan')}
                >
                  Cancel
                </Button>
              </div>
              
              <p className="text-xs text-slate-500 text-center">
                Your data is encrypted and protected under RBI guidelines
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
