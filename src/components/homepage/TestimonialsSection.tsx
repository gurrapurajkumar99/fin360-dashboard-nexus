
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const TestimonialsSection = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: 'Aditya Sharma',
      role: 'Software Engineer',
      location: 'Bangalore',
      content: 'Fin360 has completely transformed how I manage my finances. I can now track all my investments, loans, and insurance policies in one place. The AI recommendations helped me choose a credit card that saved me ₹15,000 in annual fees!',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      name: 'Priya Patel',
      role: 'Marketing Manager',
      location: 'Mumbai',
      content: 'As someone who manages multiple bank accounts and investments, Fin360 has been a game-changer. The account aggregator feature gives me a complete picture of my finances, and the regional language support means my parents can use it too!',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Arjun Singh',
      role: 'Government Employee',
      location: 'Jaipur',
      content: 'After using Fin360 for just 3 months, I discovered two insurance policies I was paying for but didn\'t need. The app\'s recommendations helped me consolidate my policies and save money while improving my coverage.',
      rating: 5,
      avatar: '👨‍💼'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-emerald-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('testimonials.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('testimonials.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <Quote className="h-8 w-8 text-emerald-500 mb-4" />
                    <div className="flex space-x-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed mb-6">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{testimonial.avatar}</div>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.role}</div>
                      <div className="text-sm text-emerald-600">{testimonial.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
