export type RecommendationPriority = 'high' | 'medium' | 'low';

export type RecommendationType =
  | 'rebalance'
  | 'opportunity'
  | 'tax'
  | 'diversify'
  | 'savings'
  | 'alert'
  | 'reward'
  | 'document'
  | 'support';

export interface AIRecommendation {
  type: RecommendationType;
  title: string;
  description: string;
  priority: RecommendationPriority;
  action: string;
}

export type RecommendationSection =
  | 'overview'
  | 'accounts'
  | 'cards'
  | 'loans'
  | 'investments'
  | 'insurance'
  | 'tax'
  | 'reports'
  | 'rewards'
  | 'documents'
  | 'support';

export const sectionTitles: Record<RecommendationSection, string> = {
  overview: 'AI Financial Recommendations',
  accounts: 'AI Account Recommendations',
  cards: 'AI Card Recommendations',
  loans: 'AI Loan Recommendations',
  investments: 'AI Investment Recommendations',
  insurance: 'AI Insurance Recommendations',
  tax: 'AI Tax Saving Recommendations',
  reports: 'AI Report Insights',
  rewards: 'AI Rewards Recommendations',
  documents: 'AI Document Recommendations',
  support: 'AI Support Recommendations',
};

export const aiRecommendationsBySection: Record<RecommendationSection, AIRecommendation[]> = {
  overview: [
    {
      type: 'savings',
      title: 'Idle Cash Detected',
      description: 'You are holding ₹1,85,000 in savings accounts earning 3%. Moving ₹1,00,000 to a liquid fund could earn about ₹4,000 more per year.',
      priority: 'high',
      action: 'Review Options',
    },
    {
      type: 'alert',
      title: 'Spending Up 18% This Month',
      description: 'Dining and online shopping drove most of the increase. Setting a category budget could save around ₹6,500 monthly.',
      priority: 'medium',
      action: 'Set Budget',
    },
    {
      type: 'opportunity',
      title: 'Credit Score Improvement Path',
      description: 'Lowering credit utilisation from 42% to under 30% may raise your score by an estimated 25-35 points in 3 months.',
      priority: 'medium',
      action: 'See Plan',
    },
    {
      type: 'tax',
      title: 'Section 80C Gap',
      description: '₹52,000 of your 80C limit is still unused this financial year. Investing it could save up to ₹16,200 in tax.',
      priority: 'low',
      action: 'Explore 80C',
    },
  ],
  accounts: [
    {
      type: 'savings',
      title: 'Consolidate Low-Balance Accounts',
      description: 'Two accounts stay below the minimum balance requirement and attract penalty charges of roughly ₹600 a quarter.',
      priority: 'high',
      action: 'Review Accounts',
    },
    {
      type: 'opportunity',
      title: 'Higher Interest Sweep Available',
      description: 'Your primary bank offers an auto-sweep FD at 7.1%. Enabling it on surplus balances could add about ₹9,800 a year.',
      priority: 'medium',
      action: 'Enable Sweep',
    },
    {
      type: 'alert',
      title: 'Recurring Charges Found',
      description: 'We spotted 4 subscriptions totalling ₹2,340 per month debited across your accounts, including 2 you rarely use.',
      priority: 'medium',
      action: 'View Charges',
    },
    {
      type: 'diversify',
      title: 'Add a Dedicated Emergency Account',
      description: 'Your emergency buffer covers 2.1 months of expenses. A target of 6 months is recommended for your profile.',
      priority: 'low',
      action: 'Start Fund',
    },
  ],
  cards: [
    {
      type: 'alert',
      title: 'High Credit Utilisation',
      description: 'You are using 42% of your total credit limit. Paying ₹38,000 before the statement date can protect your credit score.',
      priority: 'high',
      action: 'Pay Now',
    },
    {
      type: 'reward',
      title: 'Wrong Card for Online Spends',
      description: 'Using your Amazon Pay card instead of Regalia for e-commerce would have earned about 3,200 extra reward points.',
      priority: 'medium',
      action: 'Optimise Usage',
    },
    {
      type: 'savings',
      title: 'Convert Large Purchase to EMI',
      description: 'A ₹45,000 purchase can be converted to a 6-month EMI at 12% instead of 42% revolving interest, saving nearly ₹5,600.',
      priority: 'medium',
      action: 'Convert to EMI',
    },
    {
      type: 'opportunity',
      title: 'Annual Fee Waiver Within Reach',
      description: 'Spend ₹18,500 more on your Regalia card this cycle to trigger the annual fee waiver of ₹2,500.',
      priority: 'low',
      action: 'Track Spend',
    },
  ],
  loans: [
    {
      type: 'savings',
      title: 'Refinance Your Personal Loan',
      description: 'Your personal loan runs at 15.5%. Balance transfer offers at 11.2% could save roughly ₹41,000 over the remaining tenure.',
      priority: 'high',
      action: 'Compare Offers',
    },
    {
      type: 'opportunity',
      title: 'Prepay to Cut Interest',
      description: 'A one-time prepayment of ₹1,00,000 on your home loan can reduce the tenure by 14 months and save about ₹2.7 lakh.',
      priority: 'medium',
      action: 'Run Prepay Calc',
    },
    {
      type: 'alert',
      title: 'EMI Date Clustering',
      description: 'Three EMIs are debited within the same 48 hours, which risks a bounce charge. Staggering them improves cash flow.',
      priority: 'medium',
      action: 'Reschedule EMIs',
    },
    {
      type: 'tax',
      title: 'Claim Home Loan Interest',
      description: 'Interest of ₹1,94,000 paid this year qualifies under Section 24(b). Ensure it is claimed in your tax filing.',
      priority: 'low',
      action: 'Add to Tax File',
    },
  ],
  investments: [
    {
      type: 'rebalance',
      title: 'Portfolio Rebalancing Suggested',
      description: 'Your equity allocation is 5% above target. Consider shifting ₹64,000 to debt instruments for optimal risk-adjusted returns.',
      priority: 'high',
      action: 'Rebalance Now',
    },
    {
      type: 'opportunity',
      title: 'High-Growth Opportunity Detected',
      description: 'Mid-cap funds in your risk band have outperformed your current holdings by 4.2% annually over the last 3 years.',
      priority: 'medium',
      action: 'Explore Funds',
    },
    {
      type: 'tax',
      title: 'Tax Harvesting Window Open',
      description: 'Booking ₹1,00,000 of long-term gains before March keeps you inside the exemption limit and saves about ₹12,500.',
      priority: 'medium',
      action: 'Review Gains',
    },
    {
      type: 'diversify',
      title: 'Low International Exposure',
      description: 'Only 2% of your portfolio is invested outside India. A 10% allocation could reduce overall volatility.',
      priority: 'low',
      action: 'Diversify',
    },
  ],
  insurance: [
    {
      type: 'alert',
      title: 'Life Cover Shortfall',
      description: 'Your cover is ₹50 lakh against a recommended ₹1.2 crore for your income and liabilities. Term cover is the cheapest fix.',
      priority: 'high',
      action: 'Get Quotes',
    },
    {
      type: 'savings',
      title: 'Duplicate Health Policies',
      description: 'Two health policies overlap on the same benefits. Consolidating could save about ₹11,400 in yearly premiums.',
      priority: 'medium',
      action: 'Review Policies',
    },
    {
      type: 'opportunity',
      title: 'Add a Super Top-Up',
      description: 'A ₹20 lakh super top-up on your existing health plan costs roughly ₹6,000 a year and covers major hospitalisation.',
      priority: 'medium',
      action: 'Explore Top-Up',
    },
    {
      type: 'tax',
      title: 'Section 80D Not Fully Used',
      description: 'You can still claim ₹9,000 under 80D for health premiums paid for your parents this financial year.',
      priority: 'low',
      action: 'Claim 80D',
    },
  ],
  tax: [
    {
      type: 'tax',
      title: 'Old vs New Regime Comparison',
      description: 'Based on your deductions, the old regime saves you about ₹18,700 this year compared with the new regime.',
      priority: 'high',
      action: 'Compare Regimes',
    },
    {
      type: 'savings',
      title: 'NPS Deduction Unused',
      description: 'An additional ₹50,000 under Section 80CCD(1B) is still available and could reduce your tax by up to ₹15,600.',
      priority: 'medium',
      action: 'Invest in NPS',
    },
    {
      type: 'alert',
      title: 'Advance Tax Due Soon',
      description: 'Your estimated advance tax instalment of ₹24,500 is due on 15th of next month. Late payment attracts interest.',
      priority: 'medium',
      action: 'Pay Advance Tax',
    },
    {
      type: 'document',
      title: 'Missing Form 16 Details',
      description: 'One employer record has no Form 16 uploaded. Adding it makes your return filing faster and error-free.',
      priority: 'low',
      action: 'Upload Form 16',
    },
  ],
  reports: [
    {
      type: 'alert',
      title: 'Expense Trend Rising',
      description: 'Your monthly expenses have grown for 4 straight months, with a 22% jump in discretionary categories.',
      priority: 'high',
      action: 'View Breakdown',
    },
    {
      type: 'opportunity',
      title: 'Savings Rate Below Target',
      description: 'You are saving 14% of income against a healthy target of 25%. Automating ₹12,000 monthly closes most of the gap.',
      priority: 'medium',
      action: 'Automate Savings',
    },
    {
      type: 'savings',
      title: 'Cash Flow Forecast',
      description: 'Based on current patterns, next month is projected to end with a ₹7,200 shortfall before your salary credit.',
      priority: 'medium',
      action: 'See Forecast',
    },
    {
      type: 'document',
      title: 'Schedule Monthly Reports',
      description: 'Auto-generating your net worth and spending reports keeps records ready for loan and visa applications.',
      priority: 'low',
      action: 'Schedule Report',
    },
  ],
  rewards: [
    {
      type: 'reward',
      title: 'Points Expiring Soon',
      description: '8,750 reward points expire in 21 days. Redeeming them now is worth roughly ₹2,600 in vouchers.',
      priority: 'high',
      action: 'Redeem Now',
    },
    {
      type: 'opportunity',
      title: 'Better Redemption Option',
      description: 'Air-mile transfer gives about 38% more value than cashback for your current point balance.',
      priority: 'medium',
      action: 'Compare Values',
    },
    {
      type: 'savings',
      title: 'Unused Milestone Benefit',
      description: 'You are ₹9,000 away from a milestone voucher worth ₹1,500 on your primary card this quarter.',
      priority: 'medium',
      action: 'Track Milestone',
    },
    {
      type: 'reward',
      title: 'Referral Bonus Available',
      description: 'Two pending referrals will credit 3,000 bonus points once your invitees complete their first transaction.',
      priority: 'low',
      action: 'Remind Friends',
    },
  ],
  documents: [
    {
      type: 'alert',
      title: 'Documents Expiring',
      description: 'Your PAN-Aadhaar linkage proof and one insurance policy document expire within 60 days.',
      priority: 'high',
      action: 'Review Documents',
    },
    {
      type: 'document',
      title: 'Missing Loan Statements',
      description: 'Two loan accounts have no closure or sanction letter stored, which slows down future refinancing.',
      priority: 'medium',
      action: 'Upload Now',
    },
    {
      type: 'opportunity',
      title: 'Auto-Extract Data',
      description: 'AI can read your uploaded statements and populate account details automatically, saving manual entry time.',
      priority: 'medium',
      action: 'Enable Auto-Extract',
    },
    {
      type: 'savings',
      title: 'Organise for Tax Season',
      description: 'Grouping 12 tax-related documents into a single folder makes filing significantly faster this March.',
      priority: 'low',
      action: 'Organise Files',
    },
  ],
  support: [
    {
      type: 'support',
      title: 'Resolve Your Open Ticket Faster',
      description: 'Your open ticket about a failed transaction usually resolves quicker when the bank reference number is attached.',
      priority: 'high',
      action: 'Add Details',
    },
    {
      type: 'opportunity',
      title: 'Ask the AI Assistant First',
      description: 'About 78% of questions like yours are answered instantly by the AI assistant without waiting for an agent.',
      priority: 'medium',
      action: 'Chat with AI',
    },
    {
      type: 'alert',
      title: 'Security Check Recommended',
      description: 'A login from a new device was detected last week. Reviewing active sessions is a good precaution.',
      priority: 'medium',
      action: 'Review Sessions',
    },
    {
      type: 'support',
      title: 'Talk to a Human Agent',
      description: 'Complex disputes are best handled by a dedicated agent. Plus members get priority callbacks within 15 minutes.',
      priority: 'low',
      action: 'Request Callback',
    },
  ],
};
