import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <AppLogo text="Veritas" iconName="ShieldCheckIcon" size={28} className="text-primary" />

        <div className="flex items-center gap-6 text-sm font-medium text-muted">
          <a href="#compare" className="hover:text-primary transition-colors">Our Approach</a>
          <a href="#testimonials" className="hover:text-primary transition-colors">Experiences</a>
          <a href="#guide" className="hover:text-primary transition-colors">Getting Started</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
        </div>

        <p className="text-xs text-muted/60">© 2026 Veritas Medical Group</p>
      </div>
    </footer>
  );
};

export default Footer;