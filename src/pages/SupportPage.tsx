
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  HelpCircle,
  Clock,
  CheckCircle
} from 'lucide-react';
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { AIRecommendations } from "@/components/AIRecommendations";

export const SupportPage = () => {
  const tickets = [
    {
      id: 'TKT-001',
      subject: 'Unable to link bank account',
      status: 'Open',
      priority: 'High',
      date: '2025-05-15',
      lastUpdate: '2 hours ago'
    },
    {
      id: 'TKT-002',
      subject: 'Credit score not updating',
      status: 'In Progress',
      priority: 'Medium',
      date: '2025-05-10',
      lastUpdate: '1 day ago'
    },
    {
      id: 'TKT-003',
      subject: 'Investment recommendations query',
      status: 'Resolved',
      priority: 'Low',
      date: '2025-05-05',
      lastUpdate: '3 days ago'
    }
  ];

  const faqs = [
    {
      question: 'How do I connect my bank account?',
      answer: 'You can connect your bank account through the Account Aggregator framework in the Accounts section.'
    },
    {
      question: 'Why is my credit score not updating?',
      answer: 'Credit scores are updated monthly. If you notice any discrepancies, please contact our support team.'
    },
    {
      question: 'How are investment recommendations generated?',
      answer: 'Our AI algorithms analyze your financial profile, risk tolerance, and market conditions to provide personalized recommendations.'
    },
    {
      question: 'Is my financial data secure?',
      answer: 'Yes, we use bank-grade encryption and follow RBI guidelines for data security and privacy.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="flex-1">
          <DashboardHeader />
          
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Support Center</h1>
              <p className="text-gray-600">Get help with your Fin360 account and services</p>
            </div>

            <AIRecommendations section="support" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Contact Options */}
              <div className="lg:col-span-1 space-y-4">
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Contact Us</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full justify-start" variant="outline">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Live Chat
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Phone className="h-4 w-4 mr-2" />
                      Call: 1800-123-4567
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Email Support
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Support Hours</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Monday - Friday</span>
                        <span>9:00 AM - 6:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Saturday</span>
                        <span>10:00 AM - 4:00 PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sunday</span>
                        <span>Closed</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Create Ticket */}
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>Create Support Ticket</CardTitle>
                    <p className="text-gray-600">Describe your issue and we'll help you resolve it</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input placeholder="Subject" />
                    <textarea 
                      className="w-full p-3 border border-gray-300 rounded-lg resize-none" 
                      rows={4} 
                      placeholder="Describe your issue in detail..."
                    ></textarea>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600">
                      Submit Ticket
                    </Button>
                  </CardContent>
                </Card>

                {/* My Tickets */}
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle>My Support Tickets</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {tickets.map((ticket, index) => (
                        <div key={index} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <span className="font-semibold text-gray-800">{ticket.id}</span>
                                <Badge 
                                  variant={
                                    ticket.status === 'Open' ? 'destructive' : 
                                    ticket.status === 'In Progress' ? 'default' : 
                                    'secondary'
                                  }
                                  className={
                                    ticket.status === 'Resolved' ? 'bg-green-100 text-green-700' : ''
                                  }
                                >
                                  {ticket.status === 'Resolved' ? (
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                  ) : (
                                    <Clock className="h-3 w-3 mr-1" />
                                  )}
                                  {ticket.status}
                                </Badge>
                                <Badge variant="outline">
                                  {ticket.priority}
                                </Badge>
                              </div>
                              <h4 className="font-medium text-gray-800 mb-1">{ticket.subject}</h4>
                              <p className="text-sm text-gray-600">
                                Created: {ticket.date} • Last update: {ticket.lastUpdate}
                              </p>
                            </div>
                            <Button variant="outline" size="sm">
                              View
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* FAQ */}
                <Card className="bg-white shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <HelpCircle className="h-5 w-5" />
                      Frequently Asked Questions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {faqs.map((faq, index) => (
                        <div key={index} className="p-4 border border-gray-200 rounded-lg">
                          <h4 className="font-semibold text-gray-800 mb-2">{faq.question}</h4>
                          <p className="text-sm text-gray-600">{faq.answer}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
