
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Calendar, ArrowRight, User, Clock, Eye } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const BlogSection = () => {
  const { t } = useLanguage();
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

  const articles = [
    {
      id: 1,
      title: 'Why 80% of Indians Struggle with Financial Management: The Hidden Crisis',
      excerpt: 'Despite India\'s economic growth, millions struggle with basic financial management. Here\'s why and how Fin360 addresses these challenges.',
      date: '2024-06-01',
      readTime: '8 min',
      category: 'Problem Analysis',
      views: 2847,
      fullContent: `
        <h2>The Hidden Financial Crisis in India</h2>
        <p>Despite being one of the world's fastest-growing economies, India faces a massive financial literacy crisis. Recent studies show that 80% of Indians struggle with basic financial management, leading to poor financial decisions, debt traps, and missed opportunities for wealth creation.</p>
        
        <h3>The Root Causes</h3>
        <ul>
          <li><strong>Fragmented Financial Systems:</strong> Indians maintain accounts across multiple banks, investment platforms, and insurance providers with no unified view.</li>
          <li><strong>Language Barriers:</strong> Most financial services are available only in English, excluding 500+ million regional language users.</li>
          <li><strong>Lack of Financial Education:</strong> Traditional education systems don't teach practical financial management skills.</li>
          <li><strong>Complex Processes:</strong> Financial products often have complicated terms and conditions that are difficult to understand.</li>
        </ul>
        
        <h3>The Real Impact</h3>
        <p>This crisis affects millions of families:</p>
        <ul>
          <li>65% of Indians have no emergency fund</li>
          <li>Only 35% understand basic investment concepts</li>
          <li>70% rely on informal lending during emergencies</li>
          <li>Average household debt has increased by 40% in the last 5 years</li>
        </ul>
        
        <h3>How Fin360 Solves This</h3>
        <p>Fin360 addresses these challenges through:</p>
        <ul>
          <li><strong>Unified Dashboard:</strong> All financial accounts in one secure platform</li>
          <li><strong>Multi-language Support:</strong> Available in 12+ Indian languages</li>
          <li><strong>AI-Powered Insights:</strong> Personalized recommendations based on individual financial behavior</li>
          <li><strong>Simplified Interface:</strong> Easy-to-understand visualizations and guidance</li>
        </ul>
        
        <h3>The Path Forward</h3>
        <p>By leveraging technology and focusing on user experience, we can democratize financial services and empower every Indian to make informed financial decisions. The future of financial inclusion lies in making complex financial concepts simple and accessible to all.</p>
      `
    },
    {
      id: 2,
      title: 'Account Aggregation Revolution: How RBI\'s Framework is Changing India',
      excerpt: 'Learn how RBI\'s Account Aggregator framework is revolutionizing financial data access and how Fin360 leverages this for better financial management.',
      date: '2024-05-28',
      readTime: '6 min',
      category: 'Technology',
      views: 1923,
      fullContent: `
        <h2>The Account Aggregation Revolution</h2>
        <p>The Reserve Bank of India's Account Aggregator (AA) framework represents a paradigm shift in how Indians can access and manage their financial data. This revolutionary system puts users in control of their financial information like never before.</p>
        
        <h3>What is Account Aggregation?</h3>
        <p>Account Aggregation is a secure system that allows you to consolidate financial information from multiple institutions with your explicit consent. Instead of logging into different apps and websites, you can view all your financial data in one place.</p>
        
        <h3>Key Benefits</h3>
        <ul>
          <li><strong>Data Ownership:</strong> You own and control your financial data</li>
          <li><strong>Consent-Based Sharing:</strong> Share only what you want, when you want</li>
          <li><strong>Real-time Updates:</strong> Live data from all connected accounts</li>
          <li><strong>Better Financial Products:</strong> Lenders can offer better rates based on complete financial picture</li>
        </ul>
        
        <h3>How Fin360 Uses AA Framework</h3>
        <p>Fin360 is built on the AA framework to provide:</p>
        <ul>
          <li>Comprehensive financial health scoring</li>
          <li>Personalized product recommendations</li>
          <li>Automated expense categorization</li>
          <li>Investment opportunity identification</li>
        </ul>
        
        <h3>Security and Privacy</h3>
        <p>The AA framework ensures bank-grade security with:</p>
        <ul>
          <li>End-to-end encryption</li>
          <li>No data storage by aggregators</li>
          <li>Granular consent management</li>
          <li>Regular security audits</li>
        </ul>
      `
    },
    {
      id: 3,
      title: 'Breaking Language Barriers: Financial Inclusion Through Regional Languages',
      excerpt: 'Discover how multi-language support can democratize financial services for millions of Indians and bridge the digital divide.',
      date: '2024-05-25',
      readTime: '5 min',
      category: 'Inclusion',
      views: 3156,
      fullContent: `
        <h2>The Language Divide in Indian Fintech</h2>
        <p>While India rapidly digitizes its economy, a significant portion of the population remains excluded from digital financial services due to language barriers. This divide prevents millions from accessing modern financial tools and services.</p>
        
        <h3>The Numbers Tell the Story</h3>
        <ul>
          <li>Only 10% of Indians are comfortable with English</li>
          <li>500+ million potential users prefer regional languages</li>
          <li>22 official languages across different states</li>
          <li>Thousands of dialects and local variations</li>
        </ul>
        
        <h3>Current Challenges</h3>
        <p>Most fintech apps face these obstacles:</p>
        <ul>
          <li>Complex financial terminology translation</li>
          <li>Cultural context in financial advice</li>
          <li>Regional regulatory variations</li>
          <li>Limited technical infrastructure for regional languages</li>
        </ul>
        
        <h3>Fin360's Multi-Language Approach</h3>
        <p>Our platform addresses these challenges by:</p>
        <ul>
          <li><strong>Native Language Support:</strong> Full app experience in 12+ Indian languages</li>
          <li><strong>Cultural Adaptation:</strong> Financial advice tailored to regional contexts</li>
          <li><strong>Voice Integration:</strong> Voice commands in local languages</li>
          <li><strong>Visual Communication:</strong> Icons and graphics that transcend language barriers</li>
        </ul>
        
        <h3>Impact on Financial Inclusion</h3>
        <p>By supporting regional languages, we enable:</p>
        <ul>
          <li>Rural population access to digital banking</li>
          <li>Women's participation in financial decisions</li>
          <li>Elder population engagement with digital tools</li>
          <li>Small business growth through better financial access</li>
        </ul>
        
        <h3>The Road Ahead</h3>
        <p>True financial inclusion in India requires more than just translation. It demands understanding of local financial behaviors, cultural nuances, and regional economic patterns. Fin360 is committed to this comprehensive approach to democratize financial services across India.</p>
      `
    }
  ];

  const ArticleModal = ({ article }: { article: typeof articles[0] }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b">
          <div className="flex justify-between items-start">
            <div>
              <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                {article.category}
              </span>
              <h1 className="text-2xl md:text-3xl font-bold mt-4 mb-4">{article.title}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>Raj Kumar Gurrapu</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(article.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{article.readTime} read</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{article.views} views</span>
                </div>
              </div>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => setSelectedArticle(null)}
              className="text-2xl leading-none p-2"
            >
              ×
            </Button>
          </div>
        </div>
        <div className="p-6">
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.fullContent }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12 md:mb-16">
              <div className="flex items-center justify-center gap-2 mb-4">
                <BookOpen className="h-6 w-6 md:h-8 md:w-8 text-emerald-600" />
                <span className="text-emerald-600 font-semibold text-base md:text-lg">Insights & Knowledge</span>
              </div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
                Financial Literacy for Everyone
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto">
                Discover articles, tips, and insights to help you make better financial decisions and understand how Fin360 can transform your financial life.
              </p>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
              {articles.map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-all duration-300 group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between text-xs md:text-sm text-gray-500 mb-2">
                      <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full">{article.category}</span>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3 md:h-4 md:w-4" />
                        <span>{new Date(article.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <CardTitle className="text-base md:text-lg lg:text-xl group-hover:text-emerald-600 transition-colors">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 text-sm md:text-base line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500">
                        <User className="h-3 w-3 md:h-4 md:w-4" />
                        <span>Raj Kumar Gurrapu</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs md:text-sm text-gray-500">
                        <span>{article.readTime}</span>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{article.views}</span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-emerald-50 group-hover:text-emerald-600 text-xs md:text-sm"
                      onClick={() => setSelectedArticle(article.id)}
                    >
                      Read Full Article
                      <ArrowRight className="ml-2 h-3 w-3 md:h-4 md:w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center">
              <Button size="lg" variant="outline" className="border-emerald-500 text-emerald-600 hover:bg-emerald-50">
                <BookOpen className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                View All Articles
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Article Modal */}
      {selectedArticle && (
        <ArticleModal article={articles.find(a => a.id === selectedArticle)!} />
      )}
    </>
  );
};
