
import React from 'react';
import { Navbar } from '@/components/homepage/Navbar';
import { HeroSection } from '@/components/homepage/HeroSection';
import { FeaturesSection } from '@/components/homepage/FeaturesSection';
import { AccountAggregatorSection } from '@/components/homepage/AccountAggregatorSection';
import { ProductsSection } from '@/components/homepage/ProductsSection';
import { TestimonialsSection } from '@/components/homepage/TestimonialsSection';
import { TeamSection } from '@/components/homepage/TeamSection';
import { CTASection } from '@/components/homepage/CTASection';
import { Footer } from '@/components/homepage/Footer';
import { BackersSection } from '@/components/homepage/BackersSection';

export const Homepage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AccountAggregatorSection />
      <ProductsSection />
      <TestimonialsSection />
      <TeamSection />
      <BackersSection />
      <CTASection />
      <Footer />
    </div>
  );
};
