
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, AlertCircle, CheckCircle, Target } from "lucide-react";

export const FinancialHealthScore = () => {
  // Mock financial health calculation
  const creditScore = 750;
  const loanToIncomeRatio = 0.35;
  const insuranceCoverage = 0.8;
  const diversificationScore = 0.7;
  
  // Calculate financial health score (0-100)
  const calculateHealthScore = () => {
    const creditComponent = (creditScore / 850) * 30;
    const loanComponent = (1 - loanToIncomeRatio) * 25;
    const insuranceComponent = insuranceCoverage * 25;
    const diversificationComponent = diversificationScore * 20;
    
    return Math.round(creditComponent + loanComponent + insuranceComponent + diversificationComponent);
  };

  const healthScore = calculateHealthScore();
  
  const getHealthStatus = (score: number) => {
    if (score >= 80) return { status: 'Excellent', color: 'emerald', icon: CheckCircle };
    if (score >= 65) return { status: 'Good', color: 'blue', icon: TrendingUp };
    if (score >= 50) return { status: 'Fair', color: 'yellow', icon: Target };
    return { status: 'Needs Improvement', color: 'red', icon: AlertCircle };
  };

  const { status, color, icon: StatusIcon } = getHealthStatus(healthScore);

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-emerald-600" />
          Financial Health Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className={`text-4xl font-bold text-${color}-600`}>
                {healthScore}
              </div>
              <div className="text-right">
                <div className="text-lg text-slate-600">/ 100</div>
                <div className={`flex items-center gap-1 text-${color}-600`}>
                  <StatusIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">{status}</span>
                </div>
              </div>
            </div>
            <Progress 
              value={healthScore} 
              className={`h-3 bg-slate-100`}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Credit Score</span>
              <span className="font-semibold text-slate-800">{creditScore}/850</span>
            </div>
            <Progress value={(creditScore/850) * 100} className="h-2" />

            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Loan to Income Ratio</span>
              <span className="font-semibold text-slate-800">{(loanToIncomeRatio * 100).toFixed(0)}%</span>
            </div>
            <Progress value={(1 - loanToIncomeRatio) * 100} className="h-2" />

            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Insurance Coverage</span>
              <span className="font-semibold text-slate-800">{(insuranceCoverage * 100).toFixed(0)}%</span>
            </div>
            <Progress value={insuranceCoverage * 100} className="h-2" />

            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Portfolio Diversification</span>
              <span className="font-semibold text-slate-800">{(diversificationScore * 100).toFixed(0)}%</span>
            </div>
            <Progress value={diversificationScore * 100} className="h-2" />
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-slate-800 mb-2">Recommendations</h4>
            <ul className="text-sm text-slate-700 space-y-1">
              {healthScore < 80 && <li>• Consider increasing your emergency fund</li>}
              {loanToIncomeRatio > 0.4 && <li>• Reduce loan burden to improve financial health</li>}
              {insuranceCoverage < 0.9 && <li>• Increase insurance coverage for better protection</li>}
              {diversificationScore < 0.8 && <li>• Diversify your investment portfolio</li>}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
