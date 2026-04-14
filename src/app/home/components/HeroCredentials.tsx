'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Credential {
  label: string;
  sublabel: string;
  icon: 'AcademicCapIcon' | 'StarIcon' | 'ShieldCheckIcon' | 'TrophyIcon' | 'CheckBadgeIcon' | 'SparklesIcon';
  year?: string;
  color: string;
}

const credentials: Credential[] = [
  {
    label: 'Board Certified',
    sublabel: 'Internal Medicine',
    icon: 'ShieldCheckIcon',
    year: 'ABIM',
    color: '#1E3A5F',
  },
  {
    label: 'Distinguished Physician',
    sublabel: 'Regional Recognition 2024',
    icon: 'TrophyIcon',
    year: '2024',
    color: '#B45309',
  },
  {
    label: 'Exceptional Rating',
    sublabel: 'Patient Experience',
    icon: 'StarIcon',
    year: 'HCAHPS',
    color: '#D97706',
  },
  {
    label: 'Fellow',
    sublabel: 'American College of Physicians',
    icon: 'AcademicCapIcon',
    year: 'FACP',
    color: '#1E3A5F',
  },
  {
    label: 'Honored',
    sublabel: 'Clinical Excellence Award',
    icon: 'CheckBadgeIcon',
    year: '2024',
    color: '#475569',
  },
];

const HeroCredentials: React.FC = () => {
  const statLineRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Staggered badge entrance
    const badges = badgesRef.current?.querySelectorAll('.credential-shield');
    badges?.forEach((badge, i) => {
      setTimeout(() => {
        (badge as HTMLElement).style.opacity = '1';
        (badge as HTMLElement).style.transform = 'translateY(0) scale(1)';
      }, 200 + i * 120);
    });

    // Headline reveal
    setTimeout(() => {
      if (headlineRef.current) {
        headlineRef.current.style.opacity = '1';
        headlineRef.current.style.transform = 'translateY(0)';
      }
    }, 100);

    // Stat line fade
    setTimeout(() => {
      if (statLineRef.current) {
        statLineRef.current.style.opacity = '1';
        statLineRef.current.style.transform = 'translateY(0)';
      }
    }, 900);
  }, []);

  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden subtle-texture">
      {/* Atmospheric background gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[450px] rounded-full opacity-15"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(30,58,95,0.12) 0%, rgba(30,58,95,0.04) 50%, transparent 80%)',
            filter: 'blur(50px)',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section label */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="accent-line" />
          <span className="text-xs font-semibold tracking-widest2 uppercase text-muted">
            Credentials & Distinctions
          </span>
          <div className="accent-line" />
        </div>

        {/* Headline */}
        <div
          ref={headlineRef}
          className="text-center mb-14"
          style={{
            opacity: 0,
            transform: 'translateY(16px)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <h1 className="font-display font-normal text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[1.08] tracking-tight mb-5">
            Healthcare delivered with
            <br />
            <em className="not-italic text-primary font-medium">thoughtfulness and expertise.</em>
          </h1>
          <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light mt-5">
            Share your story from the start. We bring the expertise, the attention, and the commitment to understanding your complete health journey.
          </p>
        </div>

        {/* Credential Shields Array */}
        <div
          ref={badgesRef}
          className="flex flex-wrap items-stretch justify-center gap-4 mb-14"
        >
          {credentials.map((cred, i) => (
            <div
              key={i}
              className="credential-shield rounded-xl px-5 py-4 flex items-center gap-3 cursor-default select-none"
              style={{
                opacity: 0,
                transform: 'translateY(20px) scale(0.96)',
                transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)`,
                minWidth: 200,
              }}
            >
              {/* Metallic ring + icon */}
              <div
                className="w-11 h-11 rounded-full badge-ring flex items-center justify-center shrink-0 p-0.5"
              >
                <div
                  className="w-full h-full rounded-full bg-white flex items-center justify-center"
                >
                  <Icon
                    name={cred.icon}
                    size={20}
                    variant="solid"
                    className=""
                    style={{ color: cred.color } as React.CSSProperties}
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-charcoal leading-tight">
                    {cred.label}
                  </span>
                  {cred.year && (
                    <span
                      className="text-2xs font-bold px-1.5 py-0.5 rounded-full"
                      style={{
                        background: `${cred.color}15`,
                        color: cred.color,
                        fontSize: '0.6rem',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {cred.year}
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted leading-tight mt-0.5">{cred.sublabel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Stat Line */}
        <div
          ref={statLineRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6"
          style={{
            opacity: 0,
            transform: 'translateY(12px)',
            transition: 'opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {/* Stars */}
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg key={s} className="w-5 h-5 star-filled" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>

          <div className="h-5 w-px bg-border-dark hidden sm:block" />

          <span className="font-display text-2xl font-medium text-charcoal">
            4.94
          </span>
          <span className="text-muted text-sm font-medium">average across</span>
          <span className="font-semibold text-primary text-sm">980+ verified patient evaluations</span>

          <div className="h-5 w-px bg-border-dark hidden sm:block" />

          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs text-muted font-medium">Welcoming new patients</span>
          </div>
        </div>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <a
            href="#guide"
            className="btn-primary px-7 py-3.5 rounded-lg font-semibold text-base flex items-center gap-2 group"
          >
            <Icon name="ArrowDownTrayIcon" size={18} variant="outline" className="text-white" />
            Get Your Welcome Guide
          </a>
          <a
            href="#compare"
            className="btn-ghost px-7 py-3.5 rounded-lg font-semibold text-base flex items-center gap-2 group"
          >
            Explore Our Approach
            <Icon name="ChevronDownIcon" size={16} variant="outline" className="text-primary group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroCredentials;