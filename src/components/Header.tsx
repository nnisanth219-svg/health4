'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <AppLogo
          text="Veritas"
          iconName="ShieldCheckIcon"
          size={32}
          className="text-primary"
        />

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          <a
            href="#compare"
            className="hover:text-primary transition-colors duration-200"
          >
            Our Approach
          </a>
          <a
            href="#testimonials"
            className="hover:text-primary transition-colors duration-200"
          >
            Patient Experiences
          </a>
          <a
            href="#guide"
            className="hover:text-primary transition-colors duration-200"
          >
            Getting Started
          </a>
        </nav>

        <a
          href="#guide"
          className="btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold"
        >
          Get Started
        </a>
      </div>
    </header>
  );
};

export default Header;