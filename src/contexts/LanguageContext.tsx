import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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

const translations = {
  en: {
    // Navigation
    nav: {
      features: 'Features',
      howItWorks: 'How it Works',
      testimonials: 'Testimonials',
      team: 'Team',
      faq: 'FAQ',
      login: 'Login',
      register: 'Register',
      dashboard: 'Dashboard'
    },
    
    // Homepage
    hero: {
      tagline: 'Solving Real Problems • Empowering 500M+ Indians',
      title: "India's First AI-Powered Financial Super App",
      subtitle: 'Democratizing financial access for 1.4 billion Indians through AI-driven insights, seamless account aggregation, and personalized financial products. Built for the digital-first generation.',
      founder: 'Raj Kumar Gurrapu - CEO & Founder',
      founderTitle: 'CEO & Founder',
      founderDesc: 'Building the future of financial inclusion in India',
      stats: {
        users: '500M+',
        usersLabel: 'Addressable Users',
        market: '₹50L Cr',
        marketLabel: 'Market Size',
        languages: '12+',
        languagesLabel: 'Languages'
      },
      cta: {
        beta: 'Join Beta Version',
        explore: 'Explore Features'
      },
      security: 'RBI Compliant • Bank-Grade Security • ISO 27001 Certified'
    },

    // Features
    features: {
      title: 'Why Choose Fin360?',
      subtitle: 'Our platform offers unique features designed specifically for Indian users',
      panIntegration: {
        title: 'PAN-Based Integration',
        desc: 'Track all your loans and insurance policies using just your PAN number, no manual entry required.'
      },
      creditReport: {
        title: 'Free Annual Credit Report',
        desc: 'Get your complete credit report for free once a year with detailed analysis and improvement tips.'
      },
      aiRecommendations: {
        title: 'AI-Powered Recommendations',
        desc: 'Get personalized financial product recommendations based on your spending patterns and credit profile.'
      },
      healthScore: {
        title: 'Financial Health Score',
        desc: 'Get your personalized financial health score calculated based on your assets, liabilities, and spending habits.'
      },
      languageSupport: {
        title: 'Regional Language Support',
        desc: 'Use Fin360 in 10+ Indian languages including Hindi, Tamil, Telugu, Bengali, Marathi, and more.'
      },
      investmentAggregator: {
        title: 'Investment Aggregator',
        desc: 'Connect your Groww, Zerodha, Angel Broking, and Upstox accounts to track all investments in one place.'
      }
    },

    // Multilingual Section
    multilingual: {
      title: 'Multilingual Support',
      subtitle: 'Accessible in 10+ Indian Languages',
      description: 'Experience Fin360 in your preferred language with complete translation support',
      supportedLanguages: 'Supported Languages'
    },

    // Account Aggregator - Fixed missing translations
    aa: {
      title: 'Track All Your Bank Accounts with Account Aggregator',
      subtitle: "Fin360 uses India's Account Aggregator framework to securely connect to all your bank accounts with your permission.",
      feature1: 'View all your bank accounts in one place',
      feature2: 'Track spending patterns across accounts',
      feature3: 'Get insights on your cash flow',
      feature4: 'Set up alerts for low balances',
      feature5: 'Your data is never stored on our servers',
      connect: 'Connect Your Accounts',
      trusted: 'Trusted by 1M+ Indians'
    },

    // Account Aggregator (alternative key structure)
    accountAggregator: {
      title: 'Track All Your Bank Accounts with Account Aggregator',
      subtitle: "Fin360 uses India's Account Aggregator framework to securely connect to all your bank accounts with your permission.",
      features: [
        'View all your bank accounts in one place',
        'Track spending patterns across accounts',
        'Get insights on your cash flow',
        'Set up alerts for low balances',
        'Your data is never stored on our servers'
      ],
      cta: 'Connect Your Accounts',
      trustedBy: 'Trusted by 1M+ Indians',
      connectedBanks: 'Connected Banks',
      totalBalance: 'Total Balance Across Banks',
      rbiApproved: 'RBI Approved'
    },

    // Products Section
    products: {
      title: 'Personalized Financial Products',
      subtitle: 'Get AI-powered recommendations for financial products tailored to your profile',
      creditCards: {
        title: 'Credit Cards',
        desc: 'Find the best credit cards based on your spending patterns and credit score.'
      },
      loans: {
        title: 'Personal & Home Loans',
        desc: 'Compare loan offers with pre-approved limits based on your profile.'
      },
      insurance: {
        title: 'Insurance Policies',
        desc: 'Find the right insurance coverage for your life, health, and assets.'
      },
      investments: {
        title: 'Investment Options',
        desc: 'Discover mutual funds, stocks, and other investment opportunities.'
      },
      viewRecommendations: 'View Recommendations'
    },

    // Problem Solution
    problemSolution: {
      title: "The Problem We're Solving",
      subtitle: "Millions of Indians struggle with financial management due to fragmented systems and language barriers. Here's how we're changing that.",
      challenges: {
        title: 'Current Challenges',
        scattered: {
          title: 'Scattered Financial Data',
          desc: 'Indians have accounts across multiple banks, investments, and insurance platforms with no unified view.'
        },
        language: {
          title: 'Language Barriers',
          desc: 'Most financial apps are in English, excluding millions of regional language users.'
        },
        planning: {
          title: 'Poor Financial Planning',
          desc: 'Lack of personalized insights leads to poor financial decisions and missed opportunities.'
        }
      },
      impact: {
        title: 'The Real Impact on Indian Families',
        emergency: 'Have no emergency fund',
        investments: 'Understand investments',
        lending: 'Rely on informal lending',
        debt: 'Increase in household debt'
      },
      solutions: {
        title: 'Our Solutions',
        unified: {
          title: 'Unified Financial Dashboard',
          desc: 'Connect all your financial accounts in one secure, easy-to-use platform with real-time updates.'
        },
        security: {
          title: 'Bank-Grade Security',
          desc: 'RBI-compliant security with advanced encryption, consent management, and data protection.'
        },
        ai: {
          title: 'AI-Powered Insights',
          desc: 'Personalized recommendations and financial planning powered by artificial intelligence in your language.'
        }
      },
      howItWorks: {
        title: 'How Fin360 Transforms Your Financial Life',
        connect: {
          title: 'Connect All Accounts',
          desc: "Securely link banks, investments, insurance, and loans in one app using RBI's Account Aggregator framework."
        },
        analyze: {
          title: 'AI Analysis',
          desc: 'Our AI analyzes your financial data to provide personalized insights and recommendations in your preferred language.'
        },
        decide: {
          title: 'Smart Decisions',
          desc: 'Get tailored product recommendations, budget alerts, and investment opportunities based on your financial profile.'
        }
      }
    },

    // Testimonials
    testimonials: {
      title: 'What Our Users Say',
      subtitle: 'Real stories from Indians who transformed their financial lives with Fin360',
      testimonial1: {
        text: "Fin360 has completely transformed how I manage my finances. I can now track all my investments, loans, and insurance policies in one place. The AI recommendations helped me choose a credit card that saved me ₹15,000 in annual fees!",
        name: 'Aditya Sharma',
        title: 'Software Engineer',
        location: 'Bangalore'
      },
      testimonial2: {
        text: "As someone who manages multiple bank accounts and investments, Fin360 has been a game-changer. The account aggregator feature gives me a complete picture of my finances, and the regional language support means my parents can use it too!",
        name: 'Priya Patel',
        title: 'Marketing Manager',
        location: 'Mumbai'
      },
      testimonial3: {
        text: "After using Fin360 for just 3 months, I discovered two insurance policies I was paying for but didn't need. The app's recommendations helped me consolidate my policies and save money while improving my coverage.",
        name: 'Arjun Singh',
        title: 'Government Employee',
        location: 'Jaipur'
      }
    },

    // Team - Fixed missing translations
    team: {
      title: 'Meet the Founder',
      subtitle: 'Driven by a vision to democratize financial services for every Indian, regardless of their language or location.',
      founder: {
        name: 'Raj Kumar Gurrapu',
        title: 'CEO & Founder',
        desc: 'Passionate about building technology solutions that solve real problems for millions of Indians. With a vision to make financial services accessible to every Indian in their preferred language.',
        quote: '"My mission is to empower 500M+ Indians with financial freedom through technology that speaks their language."',
        mission: 'Building the future of financial inclusion in India'
      },
      founderTitle: 'CEO & Founder',
      founderDescription: 'Passionate about building technology solutions that solve real problems for millions of Indians. With a vision to make financial services accessible to every Indian in their preferred language.',
      founderVision: 'Building the future of financial inclusion in India'
    },

    // Blog
    blog: {
      title: 'Insights & Knowledge',
      subtitle: 'Financial Literacy for Everyone',
      description: 'Discover articles, tips, and insights to help you make better financial decisions and understand how Fin360 can transform your financial life.',
      viewAll: 'View All Articles'
    },

    // Backers
    backers: {
      title: "Backed by India's leading venture capital firms and financial institutions"
    },

    // CTA
    cta: {
      title: 'Ready to Transform Your Financial Life?',
      subtitle: 'Join the revolution in financial services. Experience the power of unified financial management in your preferred language.',
      beta: 'Join Beta Community',
      explore: 'Explore Features'
    },

    // Footer
    footer: {
      tagline: 'Empowering 500M+ Indians with Financial Freedom',
      description: 'Your complete financial dashboard in one place.',
      product: 'Product',
      company: 'Company',
      legal: 'Legal',
      features: 'Features',
      pricing: 'Pricing',
      integrations: 'Integrations',
      faq: 'FAQ',
      about: 'About Us',
      blog: 'Blog',
      careers: 'Careers',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      cookies: 'Cookie Policy',
      security: 'Security',
      copyright: '© 2023 Fin360. All rights reserved.'
    },

    // Dashboard
    dashboard: {
      welcome: 'Welcome',
      investments: 'Investments',
      loans: 'Loans',
      cards: 'Cards',
      insurance: 'Insurance',
      documents: 'Documents',
      accounts: 'Accounts',
      tax: 'Tax',
      reports: 'Reports',
      rewards: 'Rewards',
      support: 'Support',
      settings: 'Settings',
      logout: 'Logout',
      export: 'Export',
      newInvestment: 'New Investment',
      premiumMember: 'Premium Member',
      freeCredit: 'Free Credit Report',
      creditDesc: 'Get your complete credit report with detailed analysis',
      viewCreditReport: 'View Credit Report'
    },

    // Common
    common: {
      view: 'View',
      edit: 'Edit',
      delete: 'Delete',
      save: 'Save',
      cancel: 'Cancel',
      submit: 'Submit',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      close: 'Close'
    },

    // Investment specific
    investments: {
      portfolio: 'Portfolio',
      sip: 'SIP Plans',
      goals: 'Investment Goals',
      holdings: 'Holdings',
      performance: 'Performance',
      returns: 'Returns',
      allocation: 'Asset Allocation'
    },

    // Cards specific
    cards: {
      title: 'Cards',
      subtitle: 'Manage all your credit and debit cards',
      allCards: 'All Cards',
      transactions: 'Transactions',
      rewards: 'Rewards',
      creditCards: 'Credit Cards',
      debitCards: 'Debit Cards',
      creditLimit: 'Credit Limit',
      availableLimit: 'Available Limit',
      totalDue: 'Total Due',
      rewardPoints: 'Reward Points',
      utilization: 'Utilization',
      payBill: 'Pay Bill',
      viewStatement: 'View Statement',
      accountBalance: 'Account Balance',
      monthlySpend: 'Monthly Spend',
      blockCard: 'Block Card',
      viewTransactions: 'View Transactions',
      addCard: 'Add Card'
    },

    // Insurance specific
    insurance: {
      title: 'Insurance',
      subtitle: 'Manage your insurance policies and claims',
      activePolicies: 'Active Policies',
      recommendations: 'Recommendations',
      claimsHistory: 'Claims History',
      termLife: 'Term Life Insurance',
      health: 'Health Insurance',
      car: 'Car Insurance',
      coverage: 'Coverage',
      premium: 'Premium',
      renewalDate: 'Renewal Date',
      addPolicy: 'Add New Policy',
      analysis: 'Insurance Analysis',
      exploreOptions: 'Explore Options',
      viewAllClaims: 'View All Claims'
    },

    // Documents specific
    documents: {
      title: 'Documents',
      subtitle: 'Securely store and manage your financial documents',
      allDocuments: 'All Documents',
      identity: 'Identity Documents',
      banking: 'Banking Documents',
      upload: 'Upload Documents',
      uploadDesc: 'Drag and drop your files here or click to browse',
      chooseFiles: 'Choose Files',
      supportedFormats: 'Supported formats: PDF, JPG, PNG (Max 10MB)',
      search: 'Search documents...',
      verified: 'Verified',
      uploadedOn: 'Uploaded on',
      view: 'View',
      download: 'Download',
      noDocuments: 'No documents found',
      adjustSearch: 'Try adjusting your search or filter criteria'
    },

    // Reports specific
    reports: {
      title: 'Reports',
      subtitle: 'Comprehensive financial reports and analytics',
      monthlyReport: 'Monthly Report',
      yearlyReport: 'Yearly Report',
      expenseReport: 'Expense Report',
      incomeReport: 'Income Report',
      taxReport: 'Tax Report',
      investmentReport: 'Investment Report',
      generateReport: 'Generate Report',
      downloadReport: 'Download Report',
      period: 'Period',
      category: 'Category',
      amount: 'Amount',
      date: 'Date'
    }
  },
  
  hi: {
    // Navigation
    nav: {
      features: 'विशेषताएं',
      howItWorks: 'यह कैसे काम करता है',
      testimonials: 'प्रशंसापत्र',
      team: 'टीम',
      faq: 'अक्सर पूछे जाने वाले प्रश्न',
      login: 'लॉगिन',
      register: 'रजिस्टर',
      dashboard: 'डैशबोर्ड'
    },
    
    // Homepage
    hero: {
      tagline: 'वास्तविक समस्याओं का समाधान • 500M+ भारतीयों को सशक्त बनाना',
      title: "भारत का पहला AI-संचालित वित्तीय सुपर ऐप",
      subtitle: 'AI-संचालित अंतर्दृष्टि, निर्बाध खाता एकीकरण और व्यक्तिगत वित्तीय उत्पादों के माध्यम से 1.4 बिलियन भारतीयों के लिए वित्तीय पहुंच का लोकतंत्रीकरण। डिजिटल-फर्स्ट पीढ़ी के लिए निर्मित।',
      founder: 'राज कुमार गुर्रापु - सीईओ और संस्थापक',
      founderTitle: 'सीईओ और संस्थापक',
      founderDesc: 'भारत में वित्तीय समावेशन का भविष्य निर्माण',
      stats: {
        users: '500M+',
        usersLabel: 'संबोधित उपयोगकर्ता',
        market: '₹50L करोड़',
        marketLabel: 'बाजार का आकार',
        languages: '12+',
        languagesLabel: 'भाषाएं'
      },
      cta: {
        beta: 'बीटा संस्करण में शामिल हों',
        explore: 'विशेषताओं का अन्वेषण करें'
      },
      security: 'RBI अनुपालित • बैंक-ग्रेड सुरक्षा • ISO 27001 प्रमाणित'
    },

    // Account Aggregator
    aa: {
      title: 'खाता एग्रीगेटर के साथ अपने सभी बैंक खातों को ट्रैक करें',
      subtitle: "Fin360 आपकी अनुमति के साथ आपके सभी बैंक खातों से सुरक्षित रूप से कनेक्ट करने के लिए भारत के खाता एग्रीगेटर फ्रेमवर्क का उपयोग करता है।",
      feature1: 'एक स्थान पर अपने सभी बैंक खाते देखें',
      feature2: 'खातों में खर्च के पैटर्न को ट्रैक करें',
      feature3: 'अपने नकदी प्रवाह पर अंतर्दृष्टि प्राप्त करें',
      feature4: 'कम शेष राशि के लिए अलर्ट सेट करें',
      feature5: 'आपका डेटा कभी भी हमारे सर्वर पर संग्रहीत नहीं होता',
      connect: 'अपने खाते कनेक्ट करें',
      trusted: '1M+ भारतीयों द्वारा भरोसा'
    },

    // Team
    team: {
      title: 'संस्थापक से मिलें',
      subtitle: 'प्रत्येक भारतीय के लिए वित्तीय सेवाओं का लोकतंत्रीकरण करने के दृष्टिकोण से प्रेरित, उनकी भाषा या स्थान की परवाह किए बिना।',
      founder: {
        name: 'राज कुमार गुर्रापु',
        title: 'सीईओ और संस्थापक',
        desc: 'लाखों भारतीयों के लिए वास्तविक समस्याओं का समाधान करने वाले प्रौद्योगिकी समाधान बनाने के बारे में भावुक। प्रत्येक भारतीय के लिए उनकी पसंदीदा भाषा में वित्तीय सेवाओं को सुलभ बनाने के दृष्टिकोण के साथ।',
        quote: '"मेरा मिशन 500M+ भारतीयों को प्रौद्योगिकी के माध्यम से वित्तीय स्वतंत्रता के साथ सशक्त बनाना है जो उनकी भाषा बोलती है।"',
        mission: 'भारत में वित्तीय समावेशन का भविष्य निर्माण'
      },
      founderTitle: 'सीईओ और संस्थापक',
      founderDescription: 'लाखों भारतीयों के लिए वास्तविक समस्याओं का समाधान करने वाले प्रौद्योगिकी समाधान बनाने के बारे में भावुक।',
      founderVision: 'भारत में वित्तीय समावेशन का भविष्य निर्माण'
    }
  },

  ta: {
    nav: {
      features: 'அம்சங்கள்',
      howItWorks: 'இது எப்படி வேலை செய்கிறது',
      testimonials: 'சான்றுகள்',
      team: 'குழு',
      faq: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      login: 'உள்நுழை',
      register: 'பதிவு செய்',
      dashboard: 'டாஷ்போர்டு'
    },
    aa: {
      title: 'கணக்கு திரட்டி மூலம் உங்கள் அனைத்து வங்கிக் கணக்குகளையும் கண்காணிக்கவும்',
      subtitle: "Fin360 உங்கள் அனுமதியுடன் உங்கள் அனைத்து வங்கிக் கணக்குகளுடன் பாதுகாப்பாக இணைக்க இந்தியாவின் கணக்கு திரட்டி கட்டமைப்பைப் பயன்படுத்துகிறது.",
      feature1: 'உங்கள் அனைத்து வங்கிக் கணக்குகளையும் ஒரே இடத்தில் பார்க்கவும்',
      feature2: 'கணக்குகளில் செலவு முறைகளை கண்காணிக்கவும்',
      feature3: 'உங்கள் பண ஓட்டம் குறித்த நுண்ணறிவுகளைப் பெறுங்கள்',
      feature4: 'குறைந்த இருப்புகளுக்கான விழிப்புணர்வுகளை அமைக்கவும்',
      feature5: 'உங்கள் தரவு எங்கள் சர்வர்களில் ஒருபோதும் சேமிக்கப்படவில்லை',
      connect: 'உங்கள் கணக்குகளை இணைக்கவும்',
      trusted: '1M+ இந்தியர்களால் நம்பப்படுகிறது'
    },
    team: {
      title: 'நிறுவனரை சந்திக்கவும்',
      founderTitle: 'CEO மற்றும் நிறுவனர்',
      founderDescription: 'லட்சக்கணக்கான இந்தியர்களுக்கான உண்மையான சிக்கல்களைத் தீர்க்கும் தொழில்நுட்ப தீர்வுகளை உருவாக்குவதில் ஆர்வமுள்ளவர்.',
      founderVision: 'இந்தியாவில் நிதி உள்ளடக்கத்தின் எதிர்காலத்தை கட்டமைத்தல்'
    }
  },

  te: {
    nav: {
      features: 'లక్షణాలు',
      howItWorks: 'ఇది ఎలా పనిచేస్తుంది',
      testimonials: 'సాక్ష్యాలు',
      team: 'బృందం',
      faq: 'తరచుగా అడిగే ప్రశ్నలు',
      login: 'లాగిన్',
      register: 'నమోదు',
      dashboard: 'డ్యాష్‌బోర్డ్'
    },
    aa: {
      title: 'ఖాతా అగ్రిగేటర్‌తో మీ అన్ని బ్యాంక్ ఖాతాలను ట్రాక్ చేయండి',
      subtitle: "Fin360 మీ అనుమతితో మీ అన్ని బ్యాంక్ ఖాతాలకు సురక్షితంగా కనెక్ట్ చేయడానికి భారతదేశం యొక్క ఖాతా అగ్రిగేటర్ ఫ్రేమ్‌వర్క్‌ను ఉపయోగిస్తుంది.",
      feature1: 'మీ అన్ని బ్యాంక్ ఖాతాలను ఒకే చోట చూడండి',
      feature2: 'ఖాతాలలో వ్యయ నమూనాలను ట్రాక్ చేయండి',
      feature3: 'మీ నగదు ప్రవాహంపై అంతర్దృష్టులను పొందండి',
      feature4: 'తక్కువ బ్యాలెన్స్‌లకు అలర్ట్‌లను సెటప్ చేయండి',
      feature5: 'మీ డేటా మా సర్వర్‌లలో ఎప్పుడూ నిల్వ చేయబడదు',
      connect: 'మీ ఖాతాలను కనెక్ట్ చేయండి',
      trusted: '1M+ భారతీయులచే విశ్వసించబడింది'
    },
    team: {
      title: 'వ్యవస్థాపకుడిని కలవండి',
      founderTitle: 'CEO మరియు వ్యవస్థాపకుడు',
      founderDescription: 'లక్షలాది భారతీయుల కోసం నిజమైన సమస్యలను పరిష్కరించే సాంకేతిక పరిష్కారాలను రూపొందించడంలో ఆసక్తి గలవారు.',
      founderVision: 'భారతదేశంలో ఆర్థిక చేరిక యొక్క భవిష్యత్తును నిర్మించడం'
    }
  }
};

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('fin360_language') as Language;
    if (savedLanguage && languages.find(lang => lang.code === savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const setLanguage = (language: Language) => {
    setCurrentLanguage(language);
    localStorage.setItem('fin360_language', language);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[currentLanguage];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    // Ensure we always return a string, never an object
    if (typeof value === 'object' && value !== null) {
      console.warn(`Translation key "${key}" returned an object:`, value);
      return key; // Return the key itself as fallback
    }
    
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
