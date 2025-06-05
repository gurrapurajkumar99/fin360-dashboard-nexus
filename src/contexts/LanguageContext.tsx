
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
    // Force re-render of components
    window.dispatchEvent(new Event('languageChange'));
  };

  const translations: Record<Language, Record<string, string>> = {
    en: {
      // Navigation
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
      
      // Login/Register
      'login.title': 'Welcome Back',
      'login.subtitle': 'Sign in to your Fin360 account',
      'login.email': 'Email',
      'login.password': 'Password',
      'login.forgotPassword': 'Forgot Password?',
      'login.signIn': 'Sign In',
      'login.noAccount': 'Don\'t have an account?',
      'login.signUp': 'Sign up',
      'register.title': 'Create Account',
      'register.subtitle': 'Join Fin360 today',
      'register.name': 'Full Name',
      'register.confirmPassword': 'Confirm Password',
      'register.createAccount': 'Create Account',
      'register.hasAccount': 'Already have an account?',
      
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
    },
    
    hi: {
      // Navigation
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
      'hero.subtitle': 'AI-संचालित अंतर्दृष्टि, निर्बाध खाता एकीकरण, और व्यक्तिगत वित्तीय उत्पादों के माध्यम से 1.4 अरब भारतीयों के लिए वित्तीय पहुंच का लोकतंत्रीकरण। डिजिटल-प्रथम पीढ़ी के लिए निर्मित।',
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
      
      // Features
      'features.title': 'Fin360 क्यों चुनें?',
      'features.subtitle': 'हमारा प्लेटफॉर्म विशेष रूप से भारतीय उपयोगकर्ताओं के लिए डिज़ाइन की गई अनूठी सुविधाएं प्रदान करता है',
      'features.panIntegration': 'पैन-आधारित एकीकरण',
      'features.panDesc': 'केवल अपने पैन नंबर का उपयोग करके अपने सभी ऋणों और बीमा पॉलिसियों को ट्रैक करें, कोई मैन्युअल एंट्री की आवश्यकता नहीं।',
      'features.creditReport': 'मुफ्त वार्षिक क्रेडिट रिपोर्ट',
      'features.creditDesc': 'विस्तृत विश्लेषण और सुधार युक्तियों के साथ साल में एक बार अपनी संपूर्ण क्रेडिट रिपोर्ट मुफ्त में प्राप्त करें।',
      'features.aiRecommendations': 'AI-संचालित सिफारिशें',
      'features.aiDesc': 'अपने खर्च के पैटर्न और क्रेडिट प्रोफाइल के आधार पर व्यक्तिगत वित्तीय उत्पाद सिफारिशें प्राप्त करें।',
      'features.healthScore': 'वित्तीय स्वास्थ्य स्कोर',
      'features.healthDesc': 'अपनी संपत्ति, देनदारियों और खर्च की आदतों के आधार पर अपना व्यक्तिगत वित्तीय स्वास्थ्य स्कोर प्राप्त करें।',
      'features.languages': 'क्षेत्रीय भाषा समर्थन',
      'features.languagesDesc': 'हिंदी, तमिल, तेलुगु, बंगाली, मराठी और अन्य सहित 10+ भारतीय भाषाओं में Fin360 का उपयोग करें।',
      'features.aggregator': 'निवेश एग्रीगेटर',
      'features.aggregatorDesc': 'अपने Groww, Zerodha, Angel Broking, और Upstox खातों को जोड़कर सभी निवेशों को एक जगह ट्रैक करें।',
      
      // Team
      'team.title': 'संस्थापक से मिलें',
      'team.subtitle': 'हर भारतीय के लिए वित्तीय सेवाओं का लोकतंत्रीकरण करने की दृष्टि से प्रेरित, उनकी भाषा या स्थान की परवाह किए बिना।',
      'team.founderTitle': 'CEO और संस्थापक',
      'team.founderDescription': 'लाखों भारतीयों की वास्तविक समस्याओं को हल करने वाले प्रौद्योगिकी समाधान बनाने के बारे में भावुक। हर भारतीय को उनकी पसंदीदा भाषा में वित्तीय सेवाएं सुलभ बनाने की दृष्टि के साथ।',
      'team.founderVision': '"मेरा मिशन 500M+ भारतीयों को उनकी भाषा बोलने वाली तकनीक के माध्यम से वित्तीय स्वतंत्रता प्रदान करना है।"',
      'team.buildingFuture': 'भारत में वित्तीय समावेश का भविष्य निर्माण',
      'team.processing': 'प्रसंस्करण...',
      
      // Dashboard
      'dashboard.welcome': 'वापसी पर स्वागत है',
      'dashboard.overview': 'वित्तीय अवलोकन',
      'dashboard.accounts': 'मेरे खाते',
      'dashboard.transactions': 'हाल की लेनदेन',
      'dashboard.notifications': 'सूचनाएं',
      'dashboard.settings': 'सेटिंग्स',
      'dashboard.logout': 'लॉगआउट',
      'dashboard.investments': 'निवेश',
      'dashboard.loans': 'ऋण',
      'dashboard.cards': 'कार्ड',
      'dashboard.insurance': 'बीमा',
      'dashboard.documents': 'दस्तावेज़',
      'dashboard.tax': 'कर',
      'dashboard.reports': 'रिपोर्ट',
      'dashboard.rewards': 'पुरस्कार',
      'dashboard.support': 'सहायता',
      'dashboard.export': 'निर्यात',
      'dashboard.newInvestment': 'नया निवेश',
      'dashboard.creditReport': 'क्रेडिट रिपोर्ट',
      'dashboard.viewCreditReport': 'क्रेडिट रिपोर्ट देखें',
      'dashboard.premiumMember': 'प्रीमियम सदस्य',
      'dashboard.freeCredit': 'आपकी वार्षिक मुफ्त क्रेडिट रिपोर्ट उपलब्ध है!',
      'dashboard.creditDesc': 'हर Fin360 उपयोगकर्ता को साल में एक बार बिना किसी लागत के विस्तृत क्रेडिट रिपोर्ट मिलती है।',
      
      // Continue with other translations...
      'aa.title': 'खाता एग्रीगेटर के साथ अपने सभी बैंक खातों को ट्रैक करें',
      'aa.subtitle': 'Fin360 आपकी अनुमति से आपके सभी बैंक खातों से सुरक्षित रूप से जुड़ने के लिए भारत के खाता एग्रीगेटर फ्रेमवर्क का उपयोग करता है।',
      'aa.connect': 'अपने खाते जोड़ें',
      'aa.trusted': '10 लाख+ भारतीयों द्वारा भरोसेमंद',
      
      'cta.createAccount': 'मुफ्त खाता बनाएं',
      'footer.rights': '© 2023 Fin360. सभी अधिकार सुरक्षित।'
    },
    
    ta: {
      'nav.features': 'அம்சங்கள்',
      'nav.login': 'உள்நுழைய',
      'nav.register': 'பதிவு செய்யவும்',
      'nav.dashboard': 'டாஷ்போர்டு',
      'hero.title': 'இந்தியாவின் முதல் AI-இயங்கும்',
      'hero.titleHighlight': 'நிதி சூப்பர் ஆப்',
      'hero.downloadApp': 'ஆப்பை பதிவிறக்கவும்',
      'hero.founderTitle': 'CEO மற்றும் நிறுவனர்',
      'hero.founderMission': 'இந்தியாவில் நிதி உள்ளடக்கத்தின் எதிர்காலத்தை உருவாக்குதல்',
      'team.title': 'நிறுவனரை சந்திக்கவும்',
      'team.founderTitle': 'CEO மற்றும் நிறுவனர்',
      'dashboard.welcome': 'மீண்டும் வரவேற்கிறோம்',
      'dashboard.accounts': 'எனது கணக்குகள்',
      'dashboard.investments': 'முதலீடுகள்',
      'dashboard.loans': 'கடன்கள்',
      'dashboard.cards': 'அட்டைகள்',
      'dashboard.insurance': 'காப்பீடு',
      'cta.createAccount': 'இலவச கணக்கை உருவாக்கவும்',
      'footer.rights': '© 2023 Fin360. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
    },
    
    te: {
      'nav.features': 'లక్షణాలు',
      'nav.login': 'లాగిన్',
      'nav.register': 'రిజిస్టర్ చేయండి',
      'nav.dashboard': 'డాష్‌బోర్డ్',
      'hero.title': 'భారతదేశం యొక్క మొదటి AI-శక్తితో',
      'hero.titleHighlight': 'ఆర్థిక సూపర్ యాప్',
      'hero.downloadApp': 'యాప్ డౌన్‌లోడ్ చేయండి',
      'hero.founderTitle': 'CEO మరియు వ్యవస్థాపకుడు',
      'hero.founderMission': 'భారతదేశంలో ఆర్థిక చేరిక యొక్క భవిష్యత్తును నిర్మించడం',
      'team.title': 'వ్యవస్థాపకుడిని కలవండి',
      'team.founderTitle': 'CEO మరియు వ్యవస్థాపకుడు',
      'dashboard.welcome': 'తిరిగి స్వాగతం',
      'dashboard.accounts': 'నా ఖాతాలు',
      'dashboard.investments': 'పెట్టుబడులు',
      'dashboard.loans': 'రుణాలు',
      'dashboard.cards': 'కార్డులు',
      'dashboard.insurance': 'బీమా',
      'cta.createAccount': 'ఉచిత ఖాతా సృష్టించండి',
      'footer.rights': '© 2023 Fin360. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.'
    },
    
    bn: {
      'nav.features': 'বৈশিষ্ট্য',
      'nav.login': 'লগইন',
      'nav.register': 'নিবন্ধন করুন',
      'nav.dashboard': 'ড্যাশবোর্ড',
      'hero.title': 'ভারতের প্রথম AI-চালিত',
      'hero.titleHighlight': 'আর্থিক সুপার অ্যাপ',
      'hero.downloadApp': 'অ্যাপ ডাউনলোড করুন',
      'hero.founderTitle': 'CEO ও প্রতিষ্ঠাতা',
      'hero.founderMission': 'ভারতে আর্থিক অন্তর্ভুক্তির ভবিষ্যৎ নির্মাণ',
      'team.title': 'প্রতিষ্ঠাতার সাথে পরিচয়',
      'team.founderTitle': 'CEO ও প্রতিষ্ঠাতা',
      'dashboard.welcome': 'আবার স্বাগতম',
      'dashboard.accounts': 'আমার অ্যাকাউন্ট',
      'dashboard.investments': 'বিনিয়োগ',
      'dashboard.loans': 'ঋণ',
      'dashboard.cards': 'কার্ড',
      'dashboard.insurance': 'বীমা',
      'cta.createAccount': 'বিনামূল্যে অ্যাকাউন্ট তৈরি করুন',
      'footer.rights': '© 2023 Fin360. সমস্ত অধিকার সংরক্ষিত।'
    },
    
    mr: {
      'nav.features': 'वैशिष्ट्ये',
      'nav.login': 'लॉगिन',
      'nav.register': 'नोंदणी करा',
      'nav.dashboard': 'डॅशबॉर्ड',
      'hero.title': 'भारताचे पहिले AI-चालित',
      'hero.titleHighlight': 'आर्थिक सुपर अॅप',
      'hero.downloadApp': 'अॅप डाउनलोड करा',
      'hero.founderTitle': 'CEO आणि संस्थापक',
      'hero.founderMission': 'भारतात आर्थिक समावेशाचे भविष्य निर्माण करणे',
      'team.title': 'संस्थापकाला भेटा',
      'team.founderTitle': 'CEO आणि संस्थापक',
      'dashboard.welcome': 'परत आपले स्वागत आहे',
      'dashboard.accounts': 'माझी खाती',
      'dashboard.investments': 'गुंतवणुका',
      'dashboard.loans': 'कर्जे',
      'dashboard.cards': 'कार्डे',
      'dashboard.insurance': 'विमा',
      'cta.createAccount': 'विनामूल्य खाते तयार करा',
      'footer.rights': '© 2023 Fin360. सर्व हक्क राखीव.'
    },
    
    gu: {
      'nav.features': 'વિશેષતાઓ',
      'nav.login': 'લોગિન',
      'nav.register': 'નોંધણી કરો',
      'nav.dashboard': 'ડેશબોર્ડ',
      'hero.title': 'ભારતની પ્રથમ AI-સંચાલિત',
      'hero.titleHighlight': 'નાણાકીય સુપર એપ',
      'hero.downloadApp': 'એપ ડાઉનલોડ કરો',
      'hero.founderTitle': 'CEO અને સ્થાપક',
      'hero.founderMission': 'ભારતમાં નાણાકીય સમાવેશનું ભવિષ્ય બનાવવું',
      'team.title': 'સ્થાપકને મળો',
      'team.founderTitle': 'CEO અને સ્થાપક',
      'dashboard.welcome': 'પાછા આવવા બદલ સ્વાગત',
      'dashboard.accounts': 'મારા ખાતા',
      'dashboard.investments': 'રોકાણો',
      'dashboard.loans': 'લોન',
      'dashboard.cards': 'કાર્ડ',
      'dashboard.insurance': 'વીમો',
      'cta.createAccount': 'મફત એકાઉન્ટ બનાવો',
      'footer.rights': '© 2023 Fin360. બધા અધિકારો આરક્ષિત.'
    },
    
    kn: {
      'nav.features': 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      'nav.login': 'ಲಾಗಿನ್',
      'nav.register': 'ನೋಂದಣಿ ಮಾಡಿ',
      'nav.dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      'hero.title': 'ಭಾರತದ ಮೊದಲ AI-ಚಾಲಿತ',
      'hero.titleHighlight': 'ಹಣಕಾಸು ಸೂಪರ್ ಅಪ್ಲಿಕೇಶನ್',
      'hero.downloadApp': 'ಅಪ್ಲಿಕೇಶನ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      'hero.founderTitle': 'CEO ಮತ್ತು ಸಂಸ್ಥಾಪಕ',
      'hero.founderMission': 'ಭಾರತದಲ್ಲಿ ಹಣಕಾಸು ಸೇರ್ಪಡೆಯ ಭವಿಷ್ಯವನ್ನು ನಿರ್ಮಿಸುವುದು',
      'team.title': 'ಸಂಸ್ಥಾಪಕರನ್ನು ಭೇಟಿ ಮಾಡಿ',
      'team.founderTitle': 'CEO ಮತ್ತು ಸಂಸ್ಥಾಪಕ',
      'dashboard.welcome': 'ಮತ್ತೆ ಸ್ವಾಗತ',
      'dashboard.accounts': 'ನನ್ನ ಖಾತೆಗಳು',
      'dashboard.investments': 'ಹೂಡಿಕೆಗಳು',
      'dashboard.loans': 'ಸಾಲಗಳು',
      'dashboard.cards': 'ಕಾರ್ಡ್‌ಗಳು',
      'dashboard.insurance': 'ವಿಮೆ',
      'cta.createAccount': 'ಉಚಿತ ಖಾತೆ ರಚಿಸಿ',
      'footer.rights': '© 2023 Fin360. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'
    },
    
    ml: {
      'nav.features': 'സവിശേഷതകൾ',
      'nav.login': 'ലോഗിൻ',
      'nav.register': 'രജിസ്റ്റർ ചെയ്യുക',
      'nav.dashboard': 'ഡാഷ്ബോർഡ്',
      'hero.title': 'ഇന്ത്യയുടെ ആദ്യത്തെ AI-പവേർഡ്',
      'hero.titleHighlight': 'ഫിനാൻഷ്യൽ സൂപ്പർ ആപ്പ്',
      'hero.downloadApp': 'ആപ്പ് ഡൗൺലോഡ് ചെയ്യുക',
      'hero.founderTitle': 'CEO യും സ്ഥാപകനും',
      'hero.founderMission': 'ഇന്ത്യയിൽ സാമ്പത്തിക ഉൾപ്പെടുത്തലിന്റെ ഭാവി നിർമ്മിക്കുന്നു',
      'team.title': 'സ്ഥാപകനെ കാണുക',
      'team.founderTitle': 'CEO യും സ്ഥാപകനും',
      'dashboard.welcome': 'വീണ്ടും സ്വാഗതം',
      'dashboard.accounts': 'എന്റെ അക്കൗണ്ടുകൾ',
      'dashboard.investments': 'നിക്ഷേപങ്ങൾ',
      'dashboard.loans': 'വായ്പകൾ',
      'dashboard.cards': 'കാർഡുകൾ',
      'dashboard.insurance': 'ഇൻഷുറൻസ്',
      'cta.createAccount': 'സൗജന്യ അക്കൗണ്ട് സൃഷ്ടിക്കുക',
      'footer.rights': '© 2023 Fin360. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.'
    },
    
    pa: {
      'nav.features': 'ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
      'nav.login': 'ਲੌਗਇਨ',
      'nav.register': 'ਰਜਿਸਟਰ ਕਰੋ',
      'nav.dashboard': 'ਡੈਸ਼ਬੋਰਡ',
      'hero.title': 'ਭਾਰਤ ਦੀ ਪਹਿਲੀ AI-ਸੰਚਾਲਿਤ',
      'hero.titleHighlight': 'ਵਿੱਤੀ ਸੁਪਰ ਐਪ',
      'hero.downloadApp': 'ਐਪ ਡਾਊਨਲੋਡ ਕਰੋ',
      'hero.founderTitle': 'CEO ਅਤੇ ਸੰਸਥਾਪਕ',
      'hero.founderMission': 'ਭਾਰਤ ਵਿੱਚ ਵਿੱਤੀ ਸ਼ਮੂਲੀਅਤ ਦਾ ਭਵਿੱਖ ਬਣਾਉਣਾ',
      'team.title': 'ਸੰਸਥਾਪਕ ਨੂੰ ਮਿਲੋ',
      'team.founderTitle': 'CEO ਅਤੇ ਸੰਸਥਾਪਕ',
      'dashboard.welcome': 'ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ',
      'dashboard.accounts': 'ਮੇਰੇ ਖਾਤੇ',
      'dashboard.investments': 'ਨਿਵੇਸ਼',
      'dashboard.loans': 'ਕਰਜ਼ੇ',
      'dashboard.cards': 'ਕਾਰਡ',
      'dashboard.insurance': 'ਬੀਮਾ',
      'cta.createAccount': 'ਮੁਫਤ ਖਾਤਾ ਬਣਾਓ',
      'footer.rights': '© 2023 Fin360. ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।'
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
