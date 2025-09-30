
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Shield, Mail, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const RegisterForm = () => {
  const [step, setStep] = useState<'register' | 'verify' | 'success'>('register');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    panNumber: '',
    mobileNumber: ''
  });
  const [verificationCode, setVerificationCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call for registration
    setTimeout(() => {
      setIsLoading(false);
      setStep('verify');
    }, 2000);
  };

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate email verification
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
    }, 1500);
  };

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm border-0 shadow-xl">
        <CardHeader className="text-center">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            {step === 'success' ? <CheckCircle className="h-6 w-6 text-white" /> : <Shield className="h-6 w-6 text-white" />}
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">
            {step === 'register' && 'Create your account'}
            {step === 'verify' && 'Verify your email'}
            {step === 'success' && 'Account created!'}
          </CardTitle>
          <p className="text-gray-600">
            {step === 'register' && 'Enter your details to get started with Fin360'}
            {step === 'verify' && 'We sent a verification code to your email'}
            {step === 'success' && 'Your account has been successfully created'}
          </p>
        </CardHeader>
        
        <CardContent>
          {step === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="mt-1"
                  required
                />
              </div>
              <div>
                <Label htmlFor="pan">PAN Number</Label>
                <Input
                  id="pan"
                  type="text"
                  placeholder="ABCDE1234F"
                  value={formData.panNumber}
                  onChange={(e) => setFormData({...formData, panNumber: e.target.value.toUpperCase()})}
                  className="mt-1"
                  maxLength={10}
                  required
                />
              </div>
              <div>
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
                  className="mt-1"
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-orange-500 to-green-600"
                disabled={isLoading}
              >
                {isLoading ? 'Creating Account...' : 'Continue'}
              </Button>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Shield className="h-4 w-4" />
                <span>Your data is secure and protected</span>
              </div>
              <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Button 
                  type="button"
                  variant="link"
                  onClick={handleLoginRedirect}
                  className="text-primary hover:underline font-medium p-0 h-auto"
                >
                  Sign in
                </Button>
              </p>
            </form>
          )}

          {step === 'verify' && (
            <form onSubmit={handleVerifyEmail} className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg">
                <Mail className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Check your email</p>
                  <p className="text-xs text-gray-600">Sent to {formData.email}</p>
                </div>
              </div>
              <div>
                <Label htmlFor="verification">Verification Code</Label>
                <Input
                  id="verification"
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  className="mt-1"
                  maxLength={6}
                  required
                />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-orange-500 to-green-600"
                disabled={isLoading || verificationCode.length !== 6}
              >
                {isLoading ? 'Verifying...' : 'Verify Email'}
              </Button>
              <Button 
                type="button" 
                variant="ghost" 
                className="w-full"
                onClick={() => setStep('register')}
              >
                Back to registration
              </Button>
            </form>
          )}

          {step === 'success' && (
            <div className="space-y-4 text-center">
              <div className="p-4 bg-green-50 rounded-lg">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                <p className="text-green-800 font-medium">Account verified successfully!</p>
              </div>
              <Button 
                onClick={handleLoginRedirect}
                className="w-full bg-gradient-to-r from-orange-500 to-green-600"
              >
                Go to Login
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
