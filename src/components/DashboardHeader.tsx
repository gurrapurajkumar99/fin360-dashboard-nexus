
import React from 'react';
import { Bell, Download, Plus, Globe, FileText } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage, languages, Language } from '@/contexts/LanguageContext';
import { toast } from "sonner";

const generateCreditReportPDF = () => {
  // Generate detailed credit report content
  const creditReportContent = `
================================================================================
                          FIN360 - CREDIT REPORT
================================================================================

Report Generated: ${new Date().toLocaleDateString('en-IN', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })}

================================================================================
                           ACCOUNT HOLDER DETAILS
================================================================================

Name: John Doe
Account ID: FIN360-2024-78523
Member Since: January 2023
Membership Type: Premium Member

================================================================================
                              CREDIT SCORE SUMMARY
================================================================================

Current Credit Score: 750 / 850
Score Rating: EXCELLENT
Last Updated: ${new Date().toLocaleDateString('en-IN')}

Score History (Last 6 Months):
  - ${new Date(Date.now() - 30*24*60*60*1000).toLocaleDateString('en-IN')}: 748
  - ${new Date(Date.now() - 60*24*60*60*1000).toLocaleDateString('en-IN')}: 745
  - ${new Date(Date.now() - 90*24*60*60*1000).toLocaleDateString('en-IN')}: 742
  - ${new Date(Date.now() - 120*24*60*60*1000).toLocaleDateString('en-IN')}: 738
  - ${new Date(Date.now() - 150*24*60*60*1000).toLocaleDateString('en-IN')}: 735
  - ${new Date(Date.now() - 180*24*60*60*1000).toLocaleDateString('en-IN')}: 730

================================================================================
                           CREDIT ACCOUNTS SUMMARY
================================================================================

Total Active Accounts: 4
On-Time Payment Rate: 98.5%
Average Account Age: 4 years 3 months
Credit Utilization: 28%

ACCOUNT DETAILS:
----------------

1. HDFC Bank Credit Card
   - Account Type: Credit Card
   - Status: Active - Good Standing
   - Credit Limit: ₹2,50,000
   - Current Balance: ₹45,230
   - Utilization: 18.1%
   - Payment History: Excellent (48/48 on-time payments)
   - Account Age: 4 years

2. SBI Personal Loan
   - Account Type: Personal Loan
   - Status: Active - Good Standing
   - Original Amount: ₹5,00,000
   - Outstanding: ₹1,25,000
   - Monthly EMI: ₹12,500
   - Payment History: Excellent (36/36 on-time payments)
   - Account Age: 3 years

3. ICICI Bank Credit Card
   - Account Type: Credit Card
   - Status: Active - Good Standing
   - Credit Limit: ₹1,50,000
   - Current Balance: ₹32,100
   - Utilization: 21.4%
   - Payment History: Very Good (46/48 on-time payments)
   - Account Age: 4 years

4. Axis Bank Home Loan
   - Account Type: Home Loan
   - Status: Active - Good Standing
   - Original Amount: ₹35,00,000
   - Outstanding: ₹28,50,000
   - Monthly EMI: ₹32,450
   - Payment History: Excellent (60/60 on-time payments)
   - Account Age: 5 years

================================================================================
                           FINANCIAL HEALTH ANALYSIS
================================================================================

Overall Financial Health Score: 82/100 (GOOD)

COMPONENT BREAKDOWN:
--------------------
• Credit Score Component: 26.5/30 (88.2%)
• Debt-to-Income Ratio: 16.3/25 (65.0%)
• Insurance Coverage: 20.0/25 (80.0%)
• Portfolio Diversification: 14.0/20 (70.0%)

POSITIVE FACTORS:
-----------------
✓ Consistent on-time payments across all accounts
✓ Long credit history with stable accounts
✓ Diverse mix of credit types
✓ Low credit card utilization
✓ No recent hard inquiries

AREAS FOR IMPROVEMENT:
----------------------
• Consider reducing overall debt burden
• Increase emergency fund to 6 months of expenses
• Diversify investment portfolio further
• Consider additional term insurance coverage

================================================================================
                              RECENT INQUIRIES
================================================================================

Hard Inquiries (Last 12 Months): 1
  - HDFC Bank - Credit Card Application (3 months ago)

Soft Inquiries (Last 12 Months): 4
  - FIN360 Credit Check (Monthly)

================================================================================
                           RECOMMENDATIONS
================================================================================

Based on your credit profile, we recommend:

1. CREDIT CARD OPTIMIZATION
   - Your credit utilization is healthy at 28%
   - Consider paying down ICICI card balance further
   
2. LOAN MANAGEMENT
   - Personal loan is on track for closure in 10 months
   - Home loan payments are consistent and well-managed

3. SCORE IMPROVEMENT TIPS
   - Maintain current payment habits
   - Avoid new credit applications for 6 months
   - Keep credit utilization below 30%

4. FINANCIAL PLANNING
   - Consider increasing SIP contributions
   - Review insurance coverage annually
   - Build emergency fund to ₹3,00,000

================================================================================
                              DISCLAIMER
================================================================================

This credit report is generated by FIN360 for informational purposes only. 
The information contained herein is based on data available as of the report 
generation date. FIN360 makes no warranties regarding the accuracy or 
completeness of this information. For official credit scores, please contact 
authorized credit bureaus (CIBIL, Experian, Equifax, CRIF High Mark).

================================================================================
                         POWERED BY FIN360
              Your Complete Financial Management Platform
================================================================================
`;

  // Create blob and download
  const blob = new Blob([creditReportContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `FIN360_Credit_Report_${new Date().toISOString().split('T')[0]}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  toast.success("Credit Report Downloaded!", {
    description: "Your detailed credit report has been downloaded successfully."
  });
};

export const DashboardHeader = () => {
  const { currentLanguage, setLanguage, t } = useLanguage();

  return (
    <header className="bg-card/80 backdrop-blur-md border-b border-border/50 px-6 py-4 shadow-card-hover">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold gradient-text">{t('nav.dashboard')}</h1>
          <p className="text-muted-foreground">{t('dashboard.welcome')}, John! Here's your financial overview.</p>
        </div>

        <div className="flex items-center space-x-4">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            {t('dashboard.export')}
          </Button>
          
          <Button variant="default" size="sm" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
            <Plus className="h-4 w-4 mr-2" />
            {t('dashboard.newInvestment')}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Globe className="h-4 w-4 mr-2" />
                {languages.find(lang => lang.code === currentLanguage)?.nativeName}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as Language)}
                  className={currentLanguage === lang.code ? 'bg-primary/10 text-primary' : ''}
                >
                  {lang.nativeName}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 bg-red-500 text-white text-xs">
              3
            </Badge>
          </Button>

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
              <span className="text-white font-bold text-sm">JD</span>
            </div>
            <div className="text-right">
              <div className="font-semibold text-foreground">John Doe</div>
              <div className="text-xs text-muted-foreground">{t('dashboard.premiumMember')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Credit Report Banner */}
      <div className="mt-4 bg-gradient-card border border-border/50 rounded-xl p-4 shadow-card-hover">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{t('dashboard.freeCredit')}</h3>
              <p className="text-muted-foreground text-sm">{t('dashboard.creditDesc')}</p>
            </div>
          </div>
          <Button 
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
            onClick={generateCreditReportPDF}
          >
            {t('dashboard.viewCreditReport')}
          </Button>
        </div>
      </div>
    </header>
  );
};
