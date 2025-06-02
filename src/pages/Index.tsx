
import React, { useEffect, useState } from 'react';
import { DashboardOverview } from "@/components/DashboardOverview";
import { AccountsSection } from "@/components/AccountsSection";
import { TransactionsSection } from "@/components/TransactionsSection";
import { BudgetSection } from "@/components/BudgetSection";
import { InvestmentsSection } from "@/components/InvestmentsSection";
import { FinancialHealthScore } from "@/components/FinancialHealthScore";
import { ConsentManager } from "@/components/ConsentManager";
import { NotificationCenter } from "@/components/NotificationCenter";
import { LoginForm } from "@/components/LoginForm";
import { Header } from "@/components/Header";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const authStatus = localStorage.getItem('fin360_authenticated');
    setIsAuthenticated(authStatus === 'true');
  }, []);

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-emerald-600 bg-clip-text text-transparent mb-4">
            Finance 360°
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Your complete financial overview in one place. Track accounts, budgets, investments, and goals.
          </p>
        </div>
        
        <DashboardOverview />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <AccountsSection />
              <BudgetSection />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <TransactionsSection />
              <InvestmentsSection />
            </div>
          </div>
          
          <div className="space-y-8">
            <FinancialHealthScore />
            <NotificationCenter />
            <ConsentManager />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
