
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
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { EnhancedDashboard } from "@/components/EnhancedDashboard";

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
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-secondary/30">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          <EnhancedDashboard />
        </div>
      </div>
    </div>
  );
};

export default Index;
