
import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr' | 'gu' | 'kn' | 'ml' | 'pa';

export const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' }
];

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('fin360_language') as Language;
    if (savedLanguage && languages.find(lang => lang.code === savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem('fin360_language', lang);
    window.dispatchEvent(new Event('languageChange'));
  };

  const translations: Record<Language, Record<string, string>> = {
    en: {
      // Navigation & Common
      'nav.features': 'Features',
      'nav.howItWorks': 'How it Works',
      'nav.testimonials': 'Testimonials',
      'nav.team': 'Team',
      'nav.faq': 'FAQ',
      'nav.login': 'Login',
      'nav.register': 'Register',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.blog': 'Blog',
      'nav.dashboard': 'Dashboard',
      
      // Hero Section
      'hero.tagline': 'Solving Real Problems • Empowering 500M+ Indians',
      'hero.title': 'India\'s First AI-Powered',
      'hero.titleHighlight': 'Financial Super App',
      'hero.subtitle': 'Democratizing financial access for 1.4 billion Indians through AI-driven insights, seamless account aggregation, and personalized financial products. Built for the digital-first generation.',
      'hero.founderTitle': 'CEO & Founder',
      'hero.founderMission': 'Building the future of financial inclusion in India',
      'hero.addressableUsers': 'Addressable Users',
      'hero.marketSize': 'Market Size',
      'hero.languages': 'Languages',
      'hero.joinBeta': 'Join Beta Version',
      'hero.exploreFeatures': 'Explore Features',
      'hero.security': 'RBI Compliant • Bank-Grade Security • ISO 27001 Certified',
      'hero.creditScore': '850 Credit Score',
      'hero.availableLimit': '₹2.5L Available Limit',
      
      // Features
      'features.title': 'Why Choose Fin360?',
      'features.subtitle': 'Our platform offers unique features designed specifically for Indian users',
      'features.panIntegration': 'PAN-Based Integration',
      'features.panDesc': 'Track all your loans and insurance policies using just your PAN number, no manual entry required.',
      'features.creditReport': 'Free Annual Credit Report',
      'features.creditDesc': 'Get your complete credit report for free once a year with detailed analysis and improvement tips.',
      'features.aiRecommendations': 'AI-Powered Recommendations',
      'features.aiDesc': 'Get personalized financial product recommendations based on your spending patterns and credit profile.',
      'features.healthScore': 'Financial Health Score',
      'features.healthDesc': 'Get your personalized financial health score calculated based on your assets, liabilities, and spending habits.',
      'features.languages': 'Regional Language Support',
      'features.languagesDesc': 'Use Fin360 in 10+ Indian languages including Hindi, Tamil, Telugu, Bengali, Marathi, and more.',
      'features.aggregator': 'Investment Aggregator',
      'features.aggregatorDesc': 'Connect your Groww, Zerodha, Angel Broking, and Upstox accounts to track all investments in one place.',
      
      // Team
      'team.title': 'Meet the Founder',
      'team.subtitle': 'Driven by a vision to democratize financial services for every Indian, regardless of their language or location.',
      'team.founderTitle': 'CEO & Founder',
      'team.founderDescription': 'Passionate about building technology solutions that solve real problems for millions of Indians. With a vision to make financial services accessible to every Indian in their preferred language.',
      'team.founderVision': '"My mission is to empower 500M+ Indians with financial freedom through technology that speaks their language."',
      'team.buildingFuture': 'Building the future of financial inclusion in India',
      'team.processing': 'Processing...',
      
      // Dashboard
      'dashboard.welcome': 'Welcome back',
      'dashboard.overview': 'Financial Overview',
      'dashboard.accounts': 'My Accounts',
      'dashboard.transactions': 'Recent Transactions',
      'dashboard.notifications': 'Notifications',
      'dashboard.settings': 'Settings',
      'dashboard.logout': 'Logout',
      'dashboard.investments': 'Investments',
      'dashboard.loans': 'Loans',
      'dashboard.cards': 'Cards',
      'dashboard.insurance': 'Insurance',
      'dashboard.documents': 'Documents',
      'dashboard.tax': 'Tax',
      'dashboard.reports': 'Reports',
      'dashboard.rewards': 'Rewards',
      'dashboard.support': 'Support',
      'dashboard.export': 'Export',
      'dashboard.newInvestment': 'New Investment',
      'dashboard.creditReport': 'Credit Report',
      'dashboard.viewCreditReport': 'View Credit Report',
      'dashboard.premiumMember': 'Premium Member',
      'dashboard.freeCredit': 'Your Annual Free Credit Report is Available!',
      'dashboard.creditDesc': 'Every Fin360 user gets one detailed credit report per year at no cost.',
      
      // Investments Page
      'investments.title': 'Investment Portfolio',
      'investments.subtitle': 'Track and manage all your investments',
      'investments.portfolio': 'Portfolio',
      'investments.sip': 'SIP',
      'investments.mutualFunds': 'Mutual Funds',
      'investments.stocks': 'Stocks',
      'investments.bonds': 'Bonds',
      'investments.totalValue': 'Total Portfolio Value',
      'investments.todayGain': 'Today\'s Gain/Loss',
      'investments.totalGain': 'Total Gain/Loss',
      'investments.addInvestment': 'Add Investment',
      'investments.performance': 'Performance',
      'investments.holdings': 'Holdings',
      'investments.returns': 'Returns',
      
      // Cards Page
      'cards.title': 'Cards',
      'cards.subtitle': 'Manage your credit and debit cards',
      'cards.creditCards': 'Credit Cards',
      'cards.debitCards': 'Debit Cards',
      'cards.allCards': 'All Cards',
      'cards.transactions': 'Transactions',
      'cards.rewards': 'Rewards',
      'cards.creditLimit': 'Credit Limit',
      'cards.availableLimit': 'Available Limit',
      'cards.totalDue': 'Total Due',
      'cards.rewardPoints': 'Reward Points',
      'cards.accountBalance': 'Account Balance',
      'cards.monthlySpend': 'Monthly Spend',
      'cards.payBill': 'Pay Bill',
      'cards.viewStatement': 'View Statement',
      'cards.blockCard': 'Block Card',
      'cards.viewTransactions': 'View Transactions',
      'cards.addCard': 'Add Card',
      'cards.utilization': 'Credit Utilization',
      
      // Insurance Page
      'insurance.title': 'Insurance Coverage',
      'insurance.subtitle': 'Your active insurance policies',
      'insurance.activePolicies': 'Active Policies',
      'insurance.recommendations': 'Recommendations',
      'insurance.claimsHistory': 'Claims History',
      'insurance.termLife': 'Term Life Insurance',
      'insurance.health': 'Health Insurance',
      'insurance.car': 'Car Insurance',
      'insurance.coverage': 'Coverage',
      'insurance.premium': 'Premium',
      'insurance.renewalDate': 'Renewal Date',
      'insurance.addPolicy': 'Add New Policy',
      'insurance.analysis': 'Insurance Coverage Analysis',
      'insurance.exploreOptions': 'Explore Options',
      'insurance.viewAllClaims': 'View All Claims',
      
      // Documents Page
      'documents.title': 'Documents',
      'documents.subtitle': 'Store and manage all your important documents securely',
      'documents.upload': 'Upload New Document',
      'documents.uploadDesc': 'Drag and drop files here or click to browse',
      'documents.chooseFiles': 'Choose Files',
      'documents.supportedFormats': 'Supported formats: PDF, JPG, PNG (Max 10MB)',
      'documents.search': 'Search documents...',
      'documents.allDocuments': 'All Documents',
      'documents.identity': 'Identity Documents',
      'documents.banking': 'Banking',
      'documents.verified': 'Verified',
      'documents.view': 'View',
      'documents.download': 'Download',
      'documents.uploadedOn': 'Uploaded on',
      'documents.noDocuments': 'No documents found',
      'documents.adjustSearch': 'Try adjusting your search or upload new documents',
      
      // Account Aggregator
      'aa.title': 'Track All Your Bank Accounts with Account Aggregator',
      'aa.subtitle': 'Fin360 uses India\'s Account Aggregator framework to securely connect to all your bank accounts with your permission.',
      'aa.feature1': 'View all your bank accounts in one place',
      'aa.feature2': 'Track spending patterns across accounts',
      'aa.feature3': 'Get insights on your cash flow',
      'aa.feature4': 'Set up alerts for low balances',
      'aa.feature5': 'Your data is never stored on our servers',
      'aa.connect': 'Connect Your Accounts',
      'aa.trusted': 'Trusted by 1M+ Indians',
      
      // Products
      'products.title': 'Personalized Financial Products',
      'products.subtitle': 'Get AI-powered recommendations for financial products tailored to your profile',
      'products.creditCards': 'Credit Cards',
      'products.creditCardsDesc': 'Find the best credit cards based on your spending patterns and credit score.',
      'products.loans': 'Personal & Home Loans',
      'products.loansDesc': 'Compare loan offers with pre-approved limits based on your profile.',
      'products.insurance': 'Insurance Policies',
      'products.insuranceDesc': 'Find the right insurance coverage for your life, health, and assets.',
      'products.investments': 'Investment Options',
      'products.investmentsDesc': 'Discover mutual funds, stocks, and other investment opportunities.',
      'products.viewRecommendations': 'View Recommendations',
      
      // Blog
      'blog.title': 'Latest Insights',
      'blog.subtitle': 'Stay updated with the latest trends in personal finance and fintech',
      'blog.readMore': 'Read More',
      'blog.minutes': 'min read',
      
      // CTA
      'cta.title': 'Join 1 million+ Indians taking control of their finances',
      'cta.createAccount': 'Create Free Account',
      'cta.ready': 'Ready to Take Control of Your Finances?',
      'cta.subtitle': 'Join over 1 million Indians who are using Fin360 to manage their finances and make better financial decisions.',
      
      // Footer
      'footer.tagline': 'Your complete financial dashboard in one place.',
      'footer.product': 'Product',
      'footer.features': 'Features',
      'footer.pricing': 'Pricing',
      'footer.integrations': 'Integrations',
      'footer.company': 'Company',
      'footer.about': 'About Us',
      'footer.blog': 'Blog',
      'footer.careers': 'Careers',
      'footer.contact': 'Contact',
      'footer.legal': 'Legal',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',
      'footer.cookies': 'Cookie Policy',
      'footer.security': 'Security',
      'footer.rights': '© 2023 Fin360. All rights reserved.',
      
      // Common
      'common.loading': 'Loading...',
      'common.save': 'Save',
      'common.cancel': 'Cancel',
      'common.delete': 'Delete',
      'common.edit': 'Edit',
      'common.view': 'View',
      'common.download': 'Download',
      'common.upload': 'Upload',
      'common.search': 'Search',
      'common.filter': 'Filter',
      'common.sort': 'Sort',
      'common.back': 'Back',
      'common.next': 'Next',
      'common.previous': 'Previous',
      'common.close': 'Close',
      'common.submit': 'Submit',
      'common.confirm': 'Confirm',
      'common.yes': 'Yes',
      'common.no': 'No',
      'common.ok': 'OK',
      'common.error': 'Error',
      'common.success': 'Success',
      'common.warning': 'Warning',
      'common.info': 'Information',
      
      // Language Feature Highlight
      'multilingual.title': 'Multilingual Support',
      'multilingual.subtitle': 'Accessible in 10+ Indian Languages',
      'multilingual.description': 'Experience Fin360 in your preferred language with complete translation support',
      'multilingual.supportedLanguages': 'Supported Languages',
    },
    
    hi: {
      // Navigation & Common
      'nav.features': 'विशेषताएं',
      'nav.howItWorks': 'यह कैसे काम करता है',
      'nav.testimonials': 'प्रशंसापत्र',
      'nav.team': 'टीम',
      'nav.faq': 'सामान्य प्रश्न',
      'nav.login': 'लॉगिन',
      'nav.register': 'रजिस्टर करें',
      'nav.about': 'हमारे बारे में',
      'nav.contact': 'संपर्क',
      'nav.blog': 'ब्लॉग',
      'nav.dashboard': 'डैशबोर्ड',
      
      // Hero Section
      'hero.tagline': 'वास्तविक समस्याओं का समाधान • 500M+ भारतीयों को सशक्त बनाना',
      'hero.title': 'भारत का पहला AI-संचालित',
      'hero.titleHighlight': 'वित्तीय सुपर ऐप',
      'hero.subtitle': 'AI-संचालित अंतर्दृष्टि, निर्बाध खाता एकीकरण, और व्यक्तिगत वित्तीय उत्पादों के माध्यम से 1.4 अरब भारतीयों के लिए वित्तीय पहुंच का लोकतंत्रीकरण।',
      'hero.founderTitle': 'CEO और संस्थापक',
      'hero.founderMission': 'भारत में वित्तीय समावेश का भविष्य निर्माण',
      'hero.addressableUsers': 'पहुंचने योग्य उपयोगकर्ता',
      'hero.marketSize': 'बाजार का आकार',
      'hero.languages': 'भाषाएं',
      'hero.joinBeta': 'बीटा संस्करण में शामिल हों',
      'hero.exploreFeatures': 'सुविधाओं का अन्वेषण करें',
      'hero.security': 'RBI अनुपालित • बैंक-ग्रेड सुरक्षा • ISO 27001 प्रमाणित',
      'hero.creditScore': '850 क्रेडिट स्कोर',
      'hero.availableLimit': '₹2.5L उपलब्ध सीमा',
      
      // Dashboard
      'dashboard.welcome': 'वापसी पर स्वागत है',
      'dashboard.overview': 'वित्तीय अवलोकन',
      'dashboard.accounts': 'मेरे खाते',
      'dashboard.transactions': 'हाल की लेनदेन',
      'dashboard.investments': 'निवेश',
      'dashboard.loans': 'ऋण',
      'dashboard.cards': 'कार्ड',
      'dashboard.insurance': 'बीमा',
      'dashboard.documents': 'दस्तावेज़',
      'dashboard.tax': 'कर',
      'dashboard.reports': 'रिपोर्ट',
      'dashboard.rewards': 'पुरस्कार',
      'dashboard.support': 'सहायता',
      'dashboard.settings': 'सेटिंग्स',
      'dashboard.logout': 'लॉगआउट',
      'dashboard.export': 'निर्यात',
      'dashboard.newInvestment': 'नया निवेश',
      'dashboard.premiumMember': 'प्रीमियम सदस्य',
      'dashboard.freeCredit': 'आपकी वार्षिक मुफ्त क्रेडिट रिपोर्ट उपलब्ध है!',
      'dashboard.creditDesc': 'हर Fin360 उपयोगकर्ता को साल में एक बार बिना किसी लागत के विस्तृत क्रेडिट रिपोर्ट मिलती है।',
      'dashboard.viewCreditReport': 'क्रेडिट रिपोर्ट देखें',
      
      // Investments
      'investments.title': 'निवेश पोर्टफोलियो',
      'investments.subtitle': 'अपने सभी निवेशों को ट्रैक और प्रबंधित करें',
      'investments.portfolio': 'पोर्टफोलियो',
      'investments.sip': 'SIP',
      'investments.mutualFunds': 'म्यूचुअल फंड',
      'investments.stocks': 'स्टॉक',
      'investments.bonds': 'बॉन्ड',
      'investments.totalValue': 'कुल पोर्टफोलियो मूल्य',
      'investments.todayGain': 'आज का लाभ/हानि',
      'investments.totalGain': 'कुल लाभ/हानि',
      'investments.addInvestment': 'निवेश जोड़ें',
      
      // Cards
      'cards.title': 'कार्ड',
      'cards.subtitle': 'अपने क्रेडिट और डेबिट कार्ड प्रबंधित करें',
      'cards.creditCards': 'क्रेडिट कार्ड',
      'cards.debitCards': 'डेबिट कार्ड',
      'cards.allCards': 'सभी कार्ड',
      'cards.transactions': 'लेनदेन',
      'cards.rewards': 'पुरस्कार',
      'cards.creditLimit': 'क्रेडिट सीमा',
      'cards.availableLimit': 'उपलब्ध सीमा',
      'cards.totalDue': 'कुल बकाया',
      'cards.rewardPoints': 'रिवार्ड पॉइंट्स',
      'cards.accountBalance': 'खाता शेष',
      'cards.monthlySpend': 'मासिक खर्च',
      'cards.payBill': 'बिल का भुगतान करें',
      'cards.viewStatement': 'स्टेटमेंट देखें',
      'cards.blockCard': 'कार्ड ब्लॉक करें',
      'cards.addCard': 'कार्ड जोड़ें',
      
      // Insurance
      'insurance.title': 'बीमा कवरेज',
      'insurance.subtitle': 'आपकी सक्रिय बीमा पॉलिसियां',
      'insurance.activePolicies': 'सक्रिय पॉलिसियां',
      'insurance.recommendations': 'सिफारिशें',
      'insurance.claimsHistory': 'दावा इतिहास',
      'insurance.termLife': 'टर्म लाइफ इंश्योरेंस',
      'insurance.health': 'स्वास्थ्य बीमा',
      'insurance.car': 'कार बीमा',
      'insurance.coverage': 'कवरेज',
      'insurance.premium': 'प्रीमियम',
      'insurance.renewalDate': 'नवीकरण तिथि',
      'insurance.addPolicy': 'नई पॉलिसी जोड़ें',
      
      // Documents
      'documents.title': 'दस्तावेज़',
      'documents.subtitle': 'अपने सभी महत्वपूर्ण दस्तावेज़ों को सुरक्षित रूप से स्टोर और प्रबंधित करें',
      'documents.upload': 'नया दस्तावेज़ अपलोड करें',
      'documents.uploadDesc': 'फाइलें यहां खींचें और छोड़ें या ब्राउज़ करने के लिए क्लिक करें',
      'documents.chooseFiles': 'फाइलें चुनें',
      'documents.supportedFormats': 'समर्थित प्रारूप: PDF, JPG, PNG (अधिकतम 10MB)',
      'documents.search': 'दस्तावेज़ खोजें...',
      'documents.allDocuments': 'सभी दस्तावेज़',
      'documents.identity': 'पहचान दस्तावेज़',
      'documents.banking': 'बैंकिंग',
      'documents.verified': 'सत्यापित',
      'documents.view': 'देखें',
      'documents.download': 'डाउनलोड',
      
      // Common translations
      'features.title': 'Fin360 क्यों चुनें?',
      'team.title': 'संस्थापक से मिलें',
      'cta.createAccount': 'मुफ्त खाता बनाएं',
      'footer.rights': '© 2023 Fin360. सभी अधिकार सुरक्षित।',
      'multilingual.title': 'बहुभाषी समर्थन',
      'multilingual.subtitle': '10+ भारतीय भाषाओं में उपलब्ध',
      'multilingual.description': 'पूर्ण अनुवाद समर्थन के साथ अपनी पसंदीदा भाषा में Fin360 का अनुभव करें',
    },

    // Continue with similar extensive translations for all other languages...
    ta: {
      'nav.features': 'அம்சங்கள்',
      'nav.login': 'உள்நுழைய',
      'nav.dashboard': 'டாஷ்போர்டு',
      'hero.title': 'இந்தியாவின் முதல் AI-இயங்கும்',
      'hero.titleHighlight': 'நிதி சூப்பர் ஆப்',
      'dashboard.welcome': 'மீண்டும் வரவேற்கிறோம்',
      'dashboard.investments': 'முதலீடுகள்',
      'dashboard.cards': 'அட்டைகள்',
      'dashboard.insurance': 'காப்பீடு',
      'dashboard.documents': 'ஆவணங்கள்',
      'investments.title': 'முதலீட்டு போர்ட்ஃபோலியோ',
      'cards.title': 'அட்டைகள்',
      'insurance.title': 'காப்பீட்டு கவரேஜ்',
      'documents.title': 'ஆவணங்கள்',
      'multilingual.title': 'பல மொழி ஆதரவு',
      // Add more Tamil translations...
    },

    te: {
      'nav.features': 'లక్షణాలు',
      'nav.login': 'లాగిన్',
      'nav.dashboard': 'డాష్‌బోర్డ్',
      'hero.title': 'భారతదేశం యొక్క మొదటి AI-శక్తితో',
      'hero.titleHighlight': 'ఆర్థిక సూపర్ యాప్',
      'dashboard.welcome': 'తిరిగి స్వాగతం',
      'dashboard.investments': 'పెట్టుబడులు',
      'dashboard.cards': 'కార్డులు',
      'dashboard.insurance': 'బీమా',
      'dashboard.documents': 'పత్రాలు',
      'investments.title': 'పెట్టుబడి పోర్ట్‌ఫోలియో',
      'cards.title': 'కార్డులు',
      'insurance.title': 'బీమా కవరేజ్',
      'documents.title': 'పత్రాలు',
      'multilingual.title': 'బహుభాషా మద్దతు',
      // Add more Telugu translations...
    },

    bn: {
      'nav.features': 'বৈশিষ্ট্য',
      'nav.login': 'লগইন',
      'nav.dashboard': 'ড্যাশবোর্ড',
      'hero.title': 'ভারতের প্রথম AI-চালিত',
      'hero.titleHighlight': 'আর্থিক সুপার অ্যাপ',
      'dashboard.welcome': 'আবার স্বাগতম',
      'dashboard.investments': 'বিনিয়োগ',
      'dashboard.cards': 'কার্ড',
      'dashboard.insurance': 'বীমা',
      'dashboard.documents': 'নথি',
      'investments.title': 'বিনিয়োগ পোর্টফোলিও',
      'cards.title': 'কার্ড',
      'insurance.title': 'বীমা কভারেজ',
      'documents.title': 'নথি',
      'multilingual.title': 'বহুভাষিক সহায়তা',
      // Add more Bengali translations...
    },

    mr: {
      'nav.features': 'वैशिष्ट्ये',
      'nav.login': 'लॉगिन',
      'nav.dashboard': 'डॅशबॉर्ड',
      'hero.title': 'भारताचे पहिले AI-चालित',
      'hero.titleHighlight': 'आर्थिक सुपर अॅप',
      'dashboard.welcome': 'परत आपले स्वागत आहे',
      'dashboard.investments': 'गुंतवणुका',
      'dashboard.cards': 'कार्डे',
      'dashboard.insurance': 'विमा',
      'dashboard.documents': 'कागदपत्रे',
      'investments.title': 'गुंतवणूक पोर्टफोलिओ',
      'cards.title': 'कार्डे',
      'insurance.title': 'विमा कव्हरेज',
      'documents.title': 'कागदपत्रे',
      'multilingual.title': 'बहुभाषिक समर्थन',
      // Add more Marathi translations...
    },

    gu: {
      'nav.features': 'વિશેષતાઓ',
      'nav.login': 'લોગિન',
      'nav.dashboard': 'ડેશબોર્ડ',
      'hero.title': 'ભારતની પ્રથમ AI-સંચાલિત',
      'hero.titleHighlight': 'નાણાકીય સુપર એપ',
      'dashboard.welcome': 'પાછા આવવા બદલ સ્વાગત',
      'dashboard.investments': 'રોકાણો',
      'dashboard.cards': 'કાર્ડ',
      'dashboard.insurance': 'વીમો',
      'dashboard.documents': 'દસ્તાવેજો',
      'investments.title': 'રોકાણ પોર્ટફોલિયો',
      'cards.title': 'કાર્ડ',
      'insurance.title': 'વીમા કવરેજ',
      'documents.title': 'દસ્તાવેજો',
      'multilingual.title': 'બહુભાષી આધાર',
      // Add more Gujarati translations...
    },

    kn: {
      'nav.features': 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      'nav.login': 'ಲಾಗಿನ್',
      'nav.dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      'hero.title': 'ಭಾರತದ ಮೊದಲ AI-ಚಾಲಿತ',
      'hero.titleHighlight': 'ಹಣಕಾಸು ಸೂಪರ್ ಅಪ್ಲಿಕೇಶನ್',
      'dashboard.welcome': 'ಮತ್ತೆ ಸ್ವಾಗತ',
      'dashboard.investments': 'ಹೂಡಿಕೆಗಳು',
      'dashboard.cards': 'ಕಾರ್ಡ್‌ಗಳು',
      'dashboard.insurance': 'ವಿಮೆ',
      'dashboard.documents': 'ದಾಖಲೆಗಳು',
      'investments.title': 'ಹೂಡಿಕೆ ಪೋರ್ಟ್‌ಫೋಲಿಯೋ',
      'cards.title': 'ಕಾರ್ಡ್‌ಗಳು',
      'insurance.title': 'ವಿಮೆ ಕವರೇಜ್',
      'documents.title': 'ದಾಖಲೆಗಳು',
      'multilingual.title': 'ಬಹುಭಾಷಾ ಬೆಂಬಲ',
      // Add more Kannada translations...
    },

    ml: {
      'nav.features': 'സവിശേഷതകൾ',
      'nav.login': 'ലോഗിൻ',
      'nav.dashboard': 'ഡാഷ്ബോർഡ്',
      'hero.title': 'ഇന്ത്യയുടെ ആദ്യത്തെ AI-പവേർഡ്',
      'hero.titleHighlight': 'ഫിനാൻഷ്യൽ സൂപ്പർ ആപ്പ്',
      'dashboard.welcome': 'വീണ്ടും സ്വാഗതം',
      'dashboard.investments': 'നിക്ഷേപങ്ങൾ',
      'dashboard.cards': 'കാർഡുകൾ',
      'dashboard.insurance': 'ഇൻഷുറൻസ്',
      'dashboard.documents': 'രേഖകൾ',
      'investments.title': 'നിക്ഷേപ പോർട്ട്‌ഫോളിയോ',
      'cards.title': 'കാർഡുകൾ',
      'insurance.title': 'ഇൻഷുറൻസ് കവറേജ്',
      'documents.title': 'രേഖകൾ',
      'multilingual.title': 'ബഹുഭാഷാ പിന്തുണ',
      // Add more Malayalam translations...
    },

    pa: {
      'nav.features': 'ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
      'nav.login': 'ਲੌਗਇਨ',
      'nav.dashboard': 'ਡੈਸ਼ਬੋਰਡ',
      'hero.title': 'ਭਾਰਤ ਦੀ ਪਹਿਲੀ AI-ਸੰਚਾਲਿਤ',
      'hero.titleHighlight': 'ਵਿੱਤੀ ਸੁਪਰ ਐਪ',
      'dashboard.welcome': 'ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ',
      'dashboard.investments': 'ਨਿਵੇਸ਼',
      'dashboard.cards': 'ਕਾਰਡ',
      'dashboard.insurance': 'ਬੀਮਾ',
      'dashboard.documents': 'ਦਸਤਾਵੇਜ਼',
      'investments.title': 'ਨਿਵੇਸ਼ ਪੋਰਟਫੋਲੀਓ',
      'cards.title': 'ਕਾਰਡ',
      'insurance.title': 'ਬੀਮਾ ਕਵਰੇਜ',
      'documents.title': 'ਦਸਤਾਵੇਜ਼',
      'multilingual.title': 'ਬਹੁਭਾਸ਼ੀ ਸਹਾਇਤਾ',
      // Add more Punjabi translations...
    }
  };

  const t = (key: string): string => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
