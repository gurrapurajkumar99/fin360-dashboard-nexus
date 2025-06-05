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

    // Account Aggregator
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

    // Team
    team: {
      title: 'Meet the Founder',
      subtitle: 'Driven by a vision to democratize financial services for every Indian, regardless of their language or location.',
      founder: {
        name: 'Raj Kumar Gurrapu',
        title: 'CEO & Founder',
        desc: 'Passionate about building technology solutions that solve real problems for millions of Indians. With a vision to make financial services accessible to every Indian in their preferred language.',
        quote: '"My mission is to empower 500M+ Indians with financial freedom through technology that speaks their language."',
        mission: 'Building the future of financial inclusion in India'
      }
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

    // Features
    features: {
      title: 'Fin360 क्यों चुनें?',
      subtitle: 'हमारा प्लेटफॉर्म भारतीय उपयोगकर्ताओं के लिए विशेष रूप से डिज़ाइन की गई अनूठी विशेषताएं प्रदान करता है',
      panIntegration: {
        title: 'PAN-आधारित एकीकरण',
        desc: 'केवल अपने PAN नंबर का उपयोग करके अपने सभी ऋणों और बीमा पॉलिसियों को ट्रैक करें, कोई मैन्युअल एंट्री आवश्यक नहीं।'
      },
      creditReport: {
        title: 'निःशुल्क वार्षिक क्रेडिट रिपोर्ट',
        desc: 'विस्तृत विश्लेषण और सुधार युक्तियों के साथ साल में एक बार अपनी पूर्ण क्रेडिट रिपोर्ट निःशुल्क प्राप्त करें।'
      },
      aiRecommendations: {
        title: 'AI-संचालित सिफारिशें',
        desc: 'अपने खर्च के पैटर्न और क्रेडिट प्रोफ़ाइल के आधार पर व्यक्तिगत वित्तीय उत्पाद सिफारिशें प्राप्त करें।'
      },
      healthScore: {
        title: 'वित्तीय स्वास्थ्य स्कोर',
        desc: 'अपनी संपत्ति, देनदारियों और खर्च की आदतों के आधार पर अपना व्यक्तिगत वित्तीय स्वास्थ्य स्कोर प्राप्त करें।'
      },
      languageSupport: {
        title: 'क्षेत्रीय भाषा समर्थन',
        desc: 'हिंदी, तमिल, तेलुगु, बंगाली, मराठी और अन्य सहित 10+ भारतीय भाषाओं में Fin360 का उपयोग करें।'
      },
      investmentAggregator: {
        title: 'निवेश एग्रीगेटर',
        desc: 'एक स्थान पर सभी निवेशों को ट्रैक करने के लिए अपने Groww, Zerodha, Angel Broking और Upstox खातों को कनेक्ट करें।'
      }
    },

    // Multilingual Section
    multilingual: {
      title: 'बहुभाषी समर्थन',
      subtitle: '10+ भारतीय भाषाओं में सुलभ',
      description: 'पूर्ण अनुवाद समर्थन के साथ अपनी पसंदीदा भाषा में Fin360 का अनुभव करें',
      supportedLanguages: 'समर्थित भाषाएं'
    },

    // Account Aggregator
    accountAggregator: {
      title: 'खाता एग्रीगेटर के साथ अपने सभी बैंक खातों को ट्रैक करें',
      subtitle: "Fin360 आपकी अनुमति के साथ आपके सभी बैंक खातों से सुरक्षित रूप से कनेक्ट करने के लिए भारत के खाता एग्रीगेटर फ्रेमवर्क का उपयोग करता है।",
      features: [
        'एक स्थान पर अपने सभी बैंक खाते देखें',
        'खातों में खर्च के पैटर्न को ट्रैक करें',
        'अपने नकदी प्रवाह पर अंतर्दृष्टि प्राप्त करें',
        'कम शेष राशि के लिए अलर्ट सेट करें',
        'आपका डेटा कभी भी हमारे सर्वर पर संग्रहीत नहीं होता'
      ],
      cta: 'अपने खाते कनेक्ट करें',
      trustedBy: '1M+ भारतीयों द्वारा भरोसा',
      connectedBanks: 'कनेक्टेड बैंक',
      totalBalance: 'बैंकों में कुल शेष राशि',
      rbiApproved: 'RBI अनुमोदित'
    },

    // Products Section
    products: {
      title: 'व्यक्तिगत वित्तीय उत्पाद',
      subtitle: 'आपकी प्रोफ़ाइल के अनुकूल वित्तीय उत्पादों के लिए AI-संचालित सिफारिशें प्राप्त करें',
      creditCards: {
        title: 'क्रेडिट कार्ड',
        desc: 'अपने खर्च के पैटर्न और क्रेडिट स्कोर के आधार पर सबसे अच्छे क्रेडिट कार्ड खोजें।'
      },
      loans: {
        title: 'व्यक्तिगत और गृह ऋण',
        desc: 'अपनी प्रोफ़ाइल के आधार पर पूर्व-अनुमोदित सीमा के साथ ऋण ऑफर की तुलना करें।'
      },
      insurance: {
        title: 'बीमा पॉलिसियां',
        desc: 'अपने जीवन, स्वास्थ्य और संपत्ति के लिए सही बीमा कवरेज खोजें।'
      },
      investments: {
        title: 'निवेश विकल्प',
        desc: 'म्यूचुअल फंड, स्टॉक और अन्य निवेश अवसरों की खोज करें।'
      },
      viewRecommendations: 'सिफारिशें देखें'
    },

    // Problem Solution
    problemSolution: {
      title: "हम जो समस्या हल कर रहे हैं",
      subtitle: "लाखों भारतीय खंडित सिस्टम और भाषा बाधाओं के कारण वित्तीय प्रबंधन के साथ संघर्ष करते हैं। यहाँ बताया गया है कि हम इसे कैसे बदल रहे हैं।",
      challenges: {
        title: 'वर्तमान चुनौतियां',
        scattered: {
          title: 'बिखरा हुआ वित्तीय डेटा',
          desc: 'भारतीयों के पास कई बैंकों, निवेशों और बीमा प्लेटफॉर्म में खाते हैं जिनका कोई एकीकृत दृश्य नहीं है।'
        },
        language: {
          title: 'भाषा बाधाएं',
          desc: 'अधिकांश वित्तीय ऐप्स अंग्रेजी में हैं, जो लाखों क्षेत्रीय भाषा उपयोगकर्ताओं को बाहर करते हैं।'
        },
        planning: {
          title: 'खराब वित्तीय नियोजन',
          desc: 'व्यक्तिगत अंतर्दृष्टि की कमी खराब वित्तीय निर्णयों और छूटे हुए अवसरों की ओर ले जाती है।'
        }
      },
      impact: {
        title: 'भारतीय परिवारों पर वास्तविक प्रभाव',
        emergency: 'के पास कोई आपातकालीन फंड नहीं है',
        investments: 'निवेश को समझते हैं',
        lending: 'अनौपचारिक उधार पर निर्भर हैं',
        debt: 'घरेलू ऋण में वृद्धि'
      },
      solutions: {
        title: 'हमारे समाधान',
        unified: {
          title: 'एकीकृत वित्तीय डैशबोर्ड',
          desc: 'वास्तविक समय अपडेट के साथ एक सुरक्षित, उपयोग में आसान प्लेटफॉर्म में अपने सभी वित्तीय खातों को कनेक्ट करें।'
        },
        security: {
          title: 'बैंक-ग्रेड सुरक्षा',
          desc: 'उन्नत एन्क्रिप्शन, सहमति प्रबंधन और डेटा सुरक्षा के साथ RBI-अनुपालित सुरक्षा।'
        },
        ai: {
          title: 'AI-संचालित अंतर्दृष्टि',
          desc: 'आपकी भाषा में कृत्रिम बुद्धिमत्ता द्वारा संचालित व्यक्तिगत सिफारिशें और वित्तीय नियोजन।'
        }
      },
      howItWorks: {
        title: 'Fin360 आपके वित्तीय जीवन को कैसे बदलता है',
        connect: {
          title: 'सभी खाते कनेक्ट करें',
          desc: "RBI के खाता एग्रीगेटर फ्रेमवर्क का उपयोग करके एक ऐप में बैंकों, निवेशों, बीमा और ऋणों को सुरक्षित रूप से लिंक करें।"
        },
        analyze: {
          title: 'AI विश्लेषण',
          desc: 'हमारी AI आपके वित्तीय डेटा का विश्लेषण करती है ताकि आपकी पसंदीदा भाषा में व्यक्तिगत अंतर्दृष्टि और सिफारिशें प्रदान कर सके।'
        },
        decide: {
          title: 'स्मार्ट निर्णय',
          desc: 'अपनी वित्तीय प्रोफ़ाइल के आधार पर तैयार उत्पाद सिफारिशें, बजट अलर्ट और निवेश अवसर प्राप्त करें।'
        }
      }
    },

    // Dashboard
    dashboard: {
      welcome: 'स्वागत है',
      investments: 'निवेश',
      loans: 'ऋण',
      cards: 'कार्ड',
      insurance: 'बीमा',
      documents: 'दस्तावेज़',
      accounts: 'खाते',
      tax: 'कर',
      reports: 'रिपोर्ट्स',
      rewards: 'पुरस्कार',
      support: 'सहायता',
      settings: 'सेटिंग्स',
      logout: 'लॉगआउट',
      export: 'निर्यात',
      newInvestment: 'नया निवेश',
      premiumMember: 'प्रीमियम सदस्य',
      freeCredit: 'मुफ्त क्रेडिट रिपोर्ट',
      creditDesc: 'विस्तृत विश्लेषण के साथ अपनी पूरी क्रेडिट रिपोर्ट प्राप्त करें',
      viewCreditReport: 'क्रेडिट रिपोर्ट देखें'
    },

    // Common
    common: {
      view: 'देखें',
      edit: 'संपादित करें',
      delete: 'हटाएं',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      submit: 'जमा करें',
      loading: 'लोड हो रहा है...',
      error: 'त्रुटि',
      success: 'सफलता',
      close: 'बंद करें'
    },

    testimonials: {
      title: 'हमारे उपयोगकर्ता क्या कहते हैं',
      subtitle: 'उन भारतीयों की वास्तविक कहानियां जिन्होंने Fin360 के साथ अपने वित्तीय जीवन को बदल दिया',
      testimonial1: {
        text: "Fin360 ने मेरे वित्त प्रबंधन के तरीके को पूरी तरह से बदल दिया है। अब मैं अपने सभी निवेश, ऋण और बीमा पॉलिसियों को एक स्थान पर ट्रैक कर सकता हूं। AI सिफारिशों ने मुझे एक क्रेडिट कार्ड चुनने में मदद की जिससे मुझे वार्षिक शुल्क में ₹15,000 की बचत हुई!",
        name: 'आदित्य शर्मा',
        title: 'सॉफ्टवेयर इंजीनियर',
        location: 'बैंगलोर'
      },
      testimonial2: {
        text: "एक व्यक्ति के रूप में जो कई बैंक खाते और निवेश प्रबंधित करता है, Fin360 एक गेम-चेंजर रहा है। खाता एग्रीगेटर सुविधा मुझे मेरे वित्त की पूरी तस्वीर देती है, और क्षेत्रीय भाषा समर्थन का मतलब है कि मेरे माता-पिता भी इसका उपयोग कर सकते हैं!",
        name: 'प्रिया पटेल',
        title: 'मार्केटिंग मैनेजर',
        location: 'मुंबई'
      },
      testimonial3: {
        text: "केवल 3 महीने तक Fin360 का उपयोग करने के बाद, मुझे दो बीमा पॉलिसियों का पता चला जिनके लिए मैं भुगतान कर रहा था लेकिन जिनकी मुझे जरूरत नहीं थी। ऐप की सिफारिशों ने मुझे अपनी पॉलिसियों को समेकित करने और कवरेज में सुधार करते हुए पैसे बचाने में मदद की।",
        name: 'अर्जुन सिंह',
        title: 'सरकारी कर्मचारी',
        location: 'जयपुर'
      }
    },

    team: {
      title: 'संस्थापक से मिलें',
      subtitle: 'प्रत्येक भारतीय के लिए वित्तीय सेवाओं का लोकतंत्रीकरण करने के दृष्टिकोण से प्रेरित, उनकी भाषा या स्थान की परवाह किए बिना।',
      founder: {
        name: 'राज कुमार गुर्रापु',
        title: 'सीईओ और संस्थापक',
        desc: 'लाखों भारतीयों के लिए वास्तविक समस्याओं का समाधान करने वाले प्रौद्योगिकी समाधान बनाने के बारे में भावुक। प्रत्येक भारतीय के लिए उनकी पसंदीदा भाषा में वित्तीय सेवाओं को सुलभ बनाने के दृष्टिकोण के साथ।',
        quote: '"मेरा मिशन 500M+ भारतीयों को प्रौद्योगिकी के माध्यम से वित्तीय स्वतंत्रता के साथ सशक्त बनाना है जो उनकी भाषा बोलती है।"',
        mission: 'भारत में वित्तीय समावेशन का भविष्य निर्माण'
      }
    },

    blog: {
      title: 'अंतर्दृष्टि और ज्ञान',
      subtitle: 'सभी के लिए वित्तीय साक्षरता',
      description: 'बेहतर वित्तीय निर्णय लेने और यह समझने में मदद करने के लिए लेख, सुझाव और अंतर्दृष्टि खोजें कि Fin360 आपके वित्तीय जीवन को कैसे बदल सकता है।',
      viewAll: 'सभी लेख देखें'
    },

    backers: {
      title: "भारत की अग्रणी उद्यम पूंजी फर्मों और वित्तीय संस्थानों द्वारा समर्थित"
    },

    cta: {
      title: 'अपने वित्तीय जीवन को बदलने के लिए तैयार हैं?',
      subtitle: 'वित्तीय सेवाओं में क्रांति में शामिल हों। अपनी पसंदीदा भाषा में एकीकृत वित्तीय प्रबंधन की शक्ति का अनुभव करें।',
      beta: 'बीटा समुदाय में शामिल हों',
      explore: 'विशेषताओं का अन्वेषण करें'
    },

    footer: {
      tagline: '500M+ भारतीयों को वित्तीय स्वतंत्रता के साथ सशक्त बनाना',
      description: 'एक स्थान पर आपका पूरा वित्तीय डैशबोर्ड।',
      product: 'उत्पाद',
      company: 'कंपनी',
      legal: 'कानूनी',
      features: 'विशेषताएं',
      pricing: 'मूल्य निर्धारण',
      integrations: 'एकीकरण',
      faq: 'अक्सर पूछे जाने वाले प्रश्न',
      about: 'हमारे बारे में',
      blog: 'ब्लॉग',
      careers: 'करियर',
      contact: 'संपर्क',
      privacy: 'गोपनीयता नीति',
      terms: 'सेवा की शर्तें',
      cookies: 'कुकी नीति',
      security: 'सुरक्षा',
      copyright: '© 2023 Fin360। सभी अधिकार सुरक्षित।'
    },

    investments: {
      portfolio: 'पोर्टफोलियो',
      sip: 'SIP योजनाएं',
      goals: 'निवेश लक्ष्य',
      holdings: 'होल्डिंग्स',
      performance: 'प्रदर्शन',
      returns: 'रिटर्न',
      allocation: 'परिसंपत्ति आवंटन'
    },

    cards: {
      title: 'कार्ड',
      subtitle: 'अपने सभी क्रेडिट और डेबिट कार्ड प्रबंधित करें',
      allCards: 'सभी कार्ड',
      transactions: 'लेन-देन',
      rewards: 'पुरस्कार',
      creditCards: 'क्रेडिट कार्ड',
      debitCards: 'डेबिट कार्ड',
      creditLimit: 'क्रेडिट सीमा',
      availableLimit: 'उपलब्ध सीमा',
      totalDue: 'कुल देय',
      rewardPoints: 'रिवार्ड पॉइंट्स',
      utilization: 'उपयोग',
      payBill: 'बिल भुगतान',
      viewStatement: 'स्टेटमेंट देखें',
      accountBalance: 'खाता शेष',
      monthlySpend: 'मासिक खर्च',
      blockCard: 'कार्ड ब्लॉक करें',
      viewTransactions: 'लेन-देन देखें',
      addCard: 'कार्ड जोड़ें'
    },

    insurance: {
      title: 'बीमा',
      subtitle: 'अपनी बीमा पॉलिसियों और दावों का प्रबंधन करें',
      activePolicies: 'सक्रिय पॉलिसियां',
      recommendations: 'सिफारिशें',
      claimsHistory: 'दावों का इतिहास',
      termLife: 'टर्म लाइफ इंश्योरेंस',
      health: 'स्वास्थ्य बीमा',
      car: 'कार बीमा',
      coverage: 'कवरेज',
      premium: 'प्रीमियम',
      renewalDate: 'नवीनीकरण तिथि',
      addPolicy: 'नई पॉलिसी जोड़ें',
      analysis: 'बीमा विश्लेषण',
      exploreOptions: 'विकल्प देखें',
      viewAllClaims: 'सभी दावे देखें'
    },

    documents: {
      title: 'दस्तावेज़',
      subtitle: 'अपने वित्तीय दस्तावेज़ों को सुरक्षित रूप से संग्रहीत और प्रबंधित करें',
      allDocuments: 'सभी दस्तावेज़',
      identity: 'पहचान दस्तावेज़',
      banking: 'बैंकिंग दस्तावेज़',
      upload: 'दस्तावेज़ अपलोड करें',
      uploadDesc: 'अपनी फाइलों को यहाँ खींचें और छोड़ें या ब्राउज़ करने के लिए क्लिक करें',
      chooseFiles: 'फाइलें चुनें',
      supportedFormats: 'समर्थित प्रारूप: PDF, JPG, PNG (अधिकतम 10MB)',
      search: 'दस्तावेज़ खोजें...',
      verified: 'सत्यापित',
      uploadedOn: 'अपलोड किया गया',
      view: 'देखें',
      download: 'डाउनलोड',
      noDocuments: 'कोई दस्तावेज़ नहीं मिला',
      adjustSearch: 'अपनी खोज या फ़िल्टर मानदंड समायोजित करने का प्रयास करें'
    },

    reports: {
      title: 'रिपोर्ट्स',
      subtitle: 'व्यापक वित्तीय रिपोर्ट और विश्लेषण',
      monthlyReport: 'मासिक रिपोर्ट',
      yearlyReport: 'वार्षिक रिपोर्ट',
      expenseReport: 'व्यय रिपोर्ट',
      incomeReport: 'आय रिपोर्ट',
      taxReport: 'कर रिपोर्ट',
      investmentReport: 'निवेश रिपोर्ट',
      generateReport: 'रिपोर्ट जेनरेट करें',
      downloadReport: 'रिपोर्ट डाउनलोड करें',
      period: 'अवधि',
      category: 'श्रेणी',
      amount: 'राशि',
      date: 'तारीख'
    }
  },
  
  // ... Add all other languages with similar comprehensive translations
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
    hero: {
      tagline: 'உண்மையான சிக்கல்களைத் தீர்த்தல் • 500M+ இந்தியர்களை மேம்படுத்துதல்',
      title: "இந்தியாவின் முதல் AI-இயங்கும் நிதி சூப்பர் ஆப்",
      subtitle: 'AI-உடன்படிக்கை நுண்ணறிவு, தடையற்ற கணக்கு ஒருங்கிணைப்பு மற்றும் தனிப்பயனாக்கப்பட்ட நிதி தயாரிப்புகள் மூலம் 1.4 பில்லியன் இந்தியர்களுக்கு நிதி அணுகலை ஜனநாயகமாக்குதல். டிஜிட்டல்-முதல் தலைமுறைக்காக கட்டப்பட்டது.',
      founder: 'ராஜ் குமார் குர்ரபு - CEO மற்றும் நிறுவனர்',
      founderTitle: 'CEO மற்றும் நிறுவனர்',
      founderDesc: 'இந்தியாவில் நிதி உள்ளடக்கத்தின் எதிர்காலத்தை உருவாக்குதல்'
    },
    dashboard: {
      welcome: 'வரவேற்பு',
      investments: 'முதலீடுகள்',
      loans: 'கடன்கள்',
      cards: 'அட்டைகள்',
      insurance: 'காப்பீடு',
      documents: 'ஆவணங்கள்',
      accounts: 'கணக்குகள்',
      tax: 'வரி',
      reports: 'அறிக்கைகள்',
      rewards: 'வெகுமதிகள்',
      support: 'ஆதரவு',
      settings: 'அமைப்புகள்',
      logout: 'வெளியேறு'
    },
    reports: {
      title: 'அறிக்கைகள்',
      subtitle: 'விரிவான நிதி அறிக்கைகள் மற்றும் பகுப்பாய்வு',
      monthlyReport: 'மாதாந்திர அறிக்கை',
      yearlyReport: 'ஆண்டு அறிக்கை',
      expenseReport: 'செலவு அறிக்கை',
      incomeReport: 'வருமான அறிக்கை',
      taxReport: 'வரி அறிக்கை',
      investmentReport: 'முதலீட்டு அறிக்கை',
      generateReport: 'அறிக்கையை உருவாக்கு',
      downloadReport: 'அறிக்கையைப் பதிவிறக்கு',
      period: 'காலம்',
      category: 'வகை',
      amount: 'தொகை',
      date: 'தேதி'
    }
  },

  // Continue for other languages...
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
    dashboard: {
      welcome: 'స్వాగతం',
      investments: 'పెట్టుబడులు',
      loans: 'రుణాలు',
      cards: 'కార్డులు',
      insurance: 'బీమా',
      documents: 'పత్రాలు',
      accounts: 'ఖాతాలు',
      tax: 'పన్ను',
      reports: 'నివేదికలు',
      rewards: 'బహుమతులు',
      support: 'మద్దతు',
      settings: 'సెట్టింగులు',
      logout: 'లాగ్ అవుట్'
    },
    reports: {
      title: 'నివేదికలు',
      subtitle: 'సమగ్ర ఆర్థిక నివేదికలు మరియు విశ్లేషణలు',
      monthlyReport: 'మాసిక నివేదిక',
      yearlyReport: 'వార్షిక నివేదిక',
      expenseReport: 'వ్యయ నివేదిక',
      incomeReport: 'ఆదాయ నివేదిక',
      taxReport: 'పన్ను నివేదిక',
      investmentReport: 'పెట్టుబడి నివేదిక',
      generateReport: 'నివేదికను రూపొందించండి',
      downloadReport: 'నివేదికను డౌన్‌లోడ్ చేయండి',
      period: 'కాలం',
      category: 'వర్గం',
      amount: 'మొత్తం',
      date: 'తేదీ'
    }
  }

  // Add remaining languages following the same pattern...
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
