
import React from 'react';
import { Navbar } from '@/components/homepage/Navbar';
import { HeroSection } from '@/components/homepage/HeroSection';
import { FeaturesSection } from '@/components/homepage/FeaturesSection';
import { MultilingualSection } from '@/components/homepage/MultilingualSection';
import { AccountAggregatorSection } from '@/components/homepage/AccountAggregatorSection';
import { ProductsSection } from '@/components/homepage/ProductsSection';
import { ProblemSolutionSection } from '@/components/homepage/ProblemSolutionSection';
import { TestimonialsSection } from '@/components/homepage/TestimonialsSection';
import { TeamSection } from '@/components/homepage/TeamSection';
import { BlogSection } from '@/components/homepage/BlogSection';
import { BackersSection } from '@/components/homepage/BackersSection';
import { CTASection } from '@/components/homepage/CTASection';
import { Footer } from '@/components/homepage/Footer';

export const Homepage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-secondary/20">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <MultilingualSection />
      <AccountAggregatorSection />
      <ProductsSection />
      <ProblemSolutionSection />
      <TestimonialsSection />
      <TeamSection />
      <BlogSection />
      <BackersSection />
      <CTASection />
      <Footer />
    </div>
  );
};
