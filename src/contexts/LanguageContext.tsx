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
      
      // Dashboard
      'dashboard.welcome': 'Welcome back',
      'dashboard.overview': 'Financial Overview',
      'dashboard.accounts': 'My Accounts',
      'dashboard.transactions': 'Recent Transactions',
      'dashboard.notifications': 'Notifications',
      'dashboard.settings': 'Settings',
      'dashboard.logout': 'Logout',
      
      // Hero Section
      'hero.title': 'Your Complete Financial Dashboard in One Place',
      'hero.subtitle': 'Fin360 securely connects to your bank accounts, loans, investments, and insurance policies to give you a clear picture of your finances in all Indian languages.',
      'hero.downloadApp': 'Download App',
      'hero.learnMore': 'Learn More',
      'hero.security': 'Bank-grade security with 256-bit encryption',
      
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
      
      // Testimonials
      'testimonials.title': 'What Our Users Say',
      'testimonials.subtitle': 'Join thousands of satisfied users who have transformed their financial lives with Fin360',
      
      // Team
      'team.title': 'Meet Our Team',
      'team.subtitle': 'Our leadership team brings decades of experience from India\'s top financial institutions and technology companies',
      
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
      'footer.rights': '© 2023 Fin360. All rights reserved.'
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
      
      // Login/Register
      'login.title': 'वापस आपका स्वागत है',
      'login.subtitle': 'अपने Fin360 खाते में साइन इन करें',
      'login.email': 'ईमेल',
      'login.password': 'पासवर्ड',
      'login.forgotPassword': 'पासवर्ड भूल गए?',
      'login.signIn': 'साइन इन करें',
      'login.noAccount': 'कोई खाता नहीं है?',
      'login.signUp': 'साइन अप करें',
      'register.title': 'खाता बनाएं',
      'register.subtitle': 'आज ही Fin360 में शामिल हों',
      'register.name': 'पूरा नाम',
      'register.confirmPassword': 'पासवर्ड की पुष्टि करें',
      'register.createAccount': 'खाता बनाएं',
      'register.hasAccount': 'पहले से खाता है?',
      
      // Dashboard
      'dashboard.welcome': 'वापसी पर स्वागत है',
      'dashboard.overview': 'वित्तीय अवलोकन',
      'dashboard.accounts': 'मेरे खाते',
      'dashboard.transactions': 'हाल की लेनदेन',
      'dashboard.notifications': 'सूचनाएं',
      'dashboard.settings': 'सेटिंग्स',
      'dashboard.logout': 'लॉगआउट',
      
      // Hero Section
      'hero.title': 'एक जगह आपका संपूर्ण वित्तीय डैशबोर्ड',
      'hero.subtitle': 'Fin360 सुरक्षित रूप से आपके बैंक खातों, ऋणों, निवेशों और बीमा पॉलिसियों से जुड़ता है ताकि आप अपनी वित्तीय स्थिति को सभी भारतीय भाषाओं में देख सकें।',
      'hero.downloadApp': 'ऐप डाउनलोड करें',
      'hero.learnMore': 'और जानें',
      'hero.security': '256-बिट एन्क्रिप्शन के साथ बैंक-ग्रेड सुरक्षा',
      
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
      
      // Continue with other translations...
      'aa.title': 'खाता एग्रीगेटर के साथ अपने सभी बैंक खातों को ट्रैक करें',
      'aa.subtitle': 'Fin360 आपकी अनुमति से आपके सभी बैंक खातों से सुरक्षित रूप से जुड़ने के लिए भारत के खाता एग्रीगेटर फ्रेमवर्क का उपयोग करता है।',
      'aa.connect': 'अपने खाते जोड़ें',
      'aa.trusted': '10 लाख+ भारतीयों द्वारा भरोसेमंद',
      
      'cta.createAccount': 'मुफ्त खाता बनाएं',
      'footer.rights': '© 2023 Fin360. सभी अधिकार सुरक्षित।'
    },
    // Add other language translations as needed
    ta: {
      'nav.features': 'அம்சங்கள்',
      'nav.login': 'உள்நுழைய',
      'hero.title': 'ஒரே இடத்தில் உங்கள் முழுமையான நிதி டாஷ்போர்டு',
      'hero.downloadApp': 'ஆப்பை பதிவிறக்கவும்',
      'cta.createAccount': 'இலவச கணக்கை உருவாக்கவும்',
      'footer.rights': '© 2023 Fin360. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
    },
    te: {
      'nav.features': 'లక్షణాలు',
      'nav.login': 'లాగిన్',
      'hero.title': 'ఒకే చోట మీ పూర్తి ఆర్థిక డాష్‌బోర్డ్',
      'hero.downloadApp': 'యాప్ డౌన్‌లోడ్ చేయండి',
      'cta.createAccount': 'ఉచిత ఖాతా సృష్టించండి',
      'footer.rights': '© 2023 Fin360. అన్ని హక్కులు సురక్షితం.'
    },
    bn: {
      'nav.features': 'বৈশিষ্ট্য',
      'nav.login': 'লগইন',
      'hero.title': 'এক জায়গায় আপনার সম্পূর্ণ আর্থিক ড্যাশবোর্ড',
      'hero.downloadApp': 'অ্যাপ ডাউনলোড করুন',
      'cta.createAccount': 'বিনামূল্যে অ্যাকাউন্ট তৈরি করুন',
      'footer.rights': '© 2023 Fin360. সর্বস্বত্ব সংরক্ষিত।'
    },
    mr: {
      'nav.features': 'वैशिष्ट्ये',
      'nav.login': 'लॉगिन',
      'hero.title': 'एकाच ठिकाणी तुमचा संपूर्ण आर्थिक डॅशबॉर्ड',
      'hero.downloadApp': 'अॅप डाउनलोड करा',
      'cta.createAccount': 'विनामूल्य खाते तयार करा',
      'footer.rights': '© 2023 Fin360. सर्व हक्क राखीव.'
    },
    gu: {
      'nav.features': 'વિશેષતાઓ',
      'nav.login': 'લોગિન',
      'hero.title': 'એક જ જગ્યાએ તમારો સંપૂર્ણ નાણાકીય ડેશબોર્ડ',
      'hero.downloadApp': 'એપ ડાઉનલોડ કરો',
      'cta.createAccount': 'મફત એકાઉન્ટ બનાવો',
      'footer.rights': '© 2023 Fin360. બધા અધિકારો આરક્ષિત.'
    },
    kn: {
      'nav.features': 'ವೈಶಿಷ್ಟ್ಯಗಳು',
      'nav.login': 'ಲಾಗಿನ್',
      'hero.title': 'ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಹಣಕಾಸು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      'hero.downloadApp': 'ಅಪ್ಲಿಕೇಶನ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      'cta.createAccount': 'ಉಚಿತ ಖಾತೆ ರಚಿಸಿ',
      'footer.rights': '© 2023 Fin360. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'
    },
    ml: {
      'nav.features': 'സവിശേഷതകൾ',
      'nav.login': 'ലോഗിൻ',
      'hero.title': 'ഒരിടത്ത് നിങ്ങളുടെ പൂർണ്ണമായ സാമ്പത്തിക ഡാഷ്ബോർഡ്',
      'hero.downloadApp': 'ആപ്പ് ഡൗൺലോഡ് ചെയ്യുക',
      'cta.createAccount': 'സൗജന്യ അക്കൗണ്ട് സൃഷ്ടിക്കുക',
      'footer.rights': '© 2023 Fin360. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.'
    },
    pa: {
      'nav.features': 'ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ',
      'nav.login': 'ਲੌਗਇਨ',
      'hero.title': 'ਇੱਕ ਜਗ੍ਹਾ ਤੁਹਾਡਾ ਸੰਪੂਰਨ ਵਿੱਤੀ ਡੈਸ਼ਬੋਰਡ',
      'hero.downloadApp': 'ਐਪ ࡌਨਲੋਡ ਕਰੋ',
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
