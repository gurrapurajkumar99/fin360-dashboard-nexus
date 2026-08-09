
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  FileText, 
  Upload, 
  Download, 
  Eye, 
  Trash2,
  CreditCard,
  Heart,
  Car,
  Home,
  Shield,
  Search
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";
import { useLanguage } from '@/contexts/LanguageContext';

export const DocumentsPage = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const documents = [
    {
      id: 1,
      name: 'Aadhaar Card',
      category: 'identity',
      uploadDate: '2024-01-15',
      size: '2.3 MB',
      type: 'PDF',
      verified: true,
      icon: CreditCard
    },
    {
      id: 2,
      name: 'PAN Card',
      category: 'identity',
      uploadDate: '2024-01-15',
      size: '1.8 MB',
      type: 'PDF',
      verified: true,
      icon: CreditCard
    },
    {
      id: 3,
      name: 'Health Insurance Policy',
      category: 'insurance',
      uploadDate: '2024-02-10',
      size: '5.2 MB',
      type: 'PDF',
      verified: true,
      icon: Heart
    },
    {
      id: 4,
      name: 'Car Insurance Policy',
      category: 'insurance',
      uploadDate: '2024-02-15',
      size: '3.1 MB',
      type: 'PDF',
      verified: true,
      icon: Car
    },
    {
      id: 5,
      name: 'Home Loan Agreement',
      category: 'loans',
      uploadDate: '2024-01-20',
      size: '8.7 MB',
      type: 'PDF',
      verified: true,
      icon: Home
    },
    {
      id: 6,
      name: 'Term Insurance Policy',
      category: 'insurance',
      uploadDate: '2024-03-01',
      size: '4.5 MB',
      type: 'PDF',
      verified: true,
      icon: Shield
    },
    {
      id: 7,
      name: 'Bank Statement - HDFC',
      category: 'banking',
      uploadDate: '2024-05-01',
      size: '2.8 MB',
      type: 'PDF',
      verified: false,
      icon: FileText
    }
  ];

  const categories = [
    { id: 'all', name: t('documents.allDocuments'), count: documents.length },
    { id: 'identity', name: t('documents.identity'), count: documents.filter(d => d.category === 'identity').length },
    { id: 'insurance', name: t('dashboard.insurance'), count: documents.filter(d => d.category === 'insurance').length },
    { id: 'loans', name: t('dashboard.loans'), count: documents.filter(d => d.category === 'loans').length },
    { id: 'banking', name: t('documents.banking'), count: documents.filter(d => d.category === 'banking').length }
  ];

  const filteredDocuments = documents.filter(doc => {
    const matchesCategory = activeCategory === 'all' || doc.category === activeCategory;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">{t('documents.title')}</h1>
              <p className="text-gray-600">{t('documents.subtitle')}</p>
            </div>

            <AIRecommendations section="documents" />

            {/* Upload Section */}
            <Card className="bg-white shadow-md mb-6">
              <CardContent className="p-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{t('documents.upload')}</h3>
                  <p className="text-gray-600 mb-4">{t('documents.uploadDesc')}</p>
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    {t('documents.chooseFiles')}
                  </Button>
                  <p className="text-xs text-gray-500 mt-2">
                    {t('documents.supportedFormats')}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Search and Filter */}
            <div className="mb-6">
              <div className="flex gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder={t('documents.search')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={activeCategory === category.id ? 'default' : 'outline'}
                    onClick={() => setActiveCategory(category.id)}
                    className="flex items-center gap-2"
                  >
                    {category.name}
                    <Badge variant="secondary" className="ml-1">
                      {category.count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>

            {/* Documents Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocuments.map((doc) => {
                const Icon = doc.icon;
                return (
                  <Card key={doc.id} className="bg-white shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-3 bg-orange-50 rounded-xl">
                            <Icon className="h-6 w-6 text-orange-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-800">{doc.name}</h3>
                            <p className="text-sm text-gray-600">{doc.type} • {doc.size}</p>
                          </div>
                        </div>
                        {doc.verified && (
                          <Badge className="bg-green-100 text-green-700">
                            {t('documents.verified')}
                          </Badge>
                        )}
                      </div>

                      <div className="text-sm text-gray-600 mb-4">
                        {t('documents.uploadedOn')} {new Date(doc.uploadDate).toLocaleDateString()}
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="h-4 w-4 mr-1" />
                          {t('documents.view')}
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="h-4 w-4 mr-1" />
                          {t('documents.download')}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {filteredDocuments.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{t('documents.noDocuments')}</h3>
                <p className="text-gray-600">{t('documents.adjustSearch')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
