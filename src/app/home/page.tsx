import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroCredentials from '@/app/home/components/HeroCredentials';
import StatsImpact from '@/app/home/components/StatsImpact';
import ComparisonTable from '@/app/home/components/ComparisonTable';
import TestimonialsMosaic from '@/app/home/components/TestimonialsMosaic';
import GuideDownload from '@/app/home/components/GuideDownload';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-surface">
      <Header />
      <HeroCredentials />
      <StatsImpact />
      <ComparisonTable />
      <TestimonialsMosaic />
      <GuideDownload />
      <Footer />
    </main>
  );
}