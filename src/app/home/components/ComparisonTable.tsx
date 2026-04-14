'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface CompareRow {
  category: string;
  feature: string;
  veritas: string | boolean;
  typical: string | boolean;
  testimonial?: {
    quote: string;
    author: string;
    condition: string;
    months: number;
  };
}

const rows: CompareRow[] = [
  {
    category: 'Appointment Experience',
    feature: 'First visit duration',
    veritas: '45–75 minutes allocated',
    typical: '12–18 minutes standard',
    testimonial: {
      quote:
        'For the first time, a physician spent over an hour reviewing my entire history. She examined every previous record. I finally received a care plan — something I had been seeking for years.',
      author: 'Eleanor M.',
      condition: 'Persistent fatigue + metabolic concerns',
      months: 16,
    },
  },
  {
    category: 'Appointment Experience',
    feature: 'Urgent scheduling availability',
    veritas: 'Reserved slots each day',
    typical: '3–5 day delay common',
  },
  {
    category: 'Diagnostic Approach',
    feature: 'Detailed laboratory review',
    veritas: true,
    typical: false,
    testimonial: {
      quote:
        'Previous providers dismissed my results as "within normal limits." Dr. Chen walked me through specific markers shifting over time and explained the clinical significance.',
      author: 'Robert K.',
      condition: 'Unexplained inflammation patterns',
      months: 8,
    },
  },
  {
    category: 'Diagnostic Approach',
    feature: 'Comprehensive metabolic assessment',
    veritas: 'Routine at initial evaluation',
    typical: 'Specialist referral typically required',
  },
  {
    category: 'Diagnostic Approach',
    feature: 'Medication regimen analysis',
    veritas: 'Complete cross-medication evaluation',
    typical: 'Automated alert system only',
    testimonial: {
      quote:
        'I was juggling eight prescriptions from various specialists. No one had assessed them holistically. Within three appointments, we identified and discontinued two drugs contributing to my confusion.',
      author: 'Dorothy P.',
      condition: 'Complex medication management',
      months: 20,
    },
  },
  {
    category: 'Communication',
    feature: 'Extended-hours access',
    veritas: 'Secure messaging, 3.8 hr average reply',
    typical: 'Voicemail or emergency department',
  },
  {
    category: 'Communication',
    feature: 'Protocol for flagged results',
    veritas: 'Direct physician contact within 24 hrs',
    typical: 'Automated portal notification',
    testimonial: {
      quote:
        'My inflammatory markers were elevated on a Thursday evening. Dr. Patel personally called by 6 PM, explained the implications, and adjusted my treatment before the weekend.',
      author: 'William S.',
      condition: 'Autoimmune monitoring',
      months: 5,
    },
  },
  {
    category: 'Care Coordination',
    feature: 'Specialist collaboration',
    veritas: 'Proactive coordination with full records',
    typical: 'Basic referral documentation',
  },
  {
    category: 'Care Coordination',
    feature: 'Addressing previously overlooked concerns',
    veritas: true,
    typical: false,
    testimonial: {
      quote:
        'I arrived with fifteen symptoms that multiple providers had dismissed over five years. Dr. Martinez approached my case as a interconnected system to understand, not symptoms to suppress.',
      author: 'Catherine L.',
      condition: 'Multi-systemic chronic presentation',
      months: 28,
    },
  },
];

const CheckMark: React.FC = () => (
  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/10">
    <Icon name="CheckIcon" size={16} variant="solid" className="compare-check" />
  </span>
);

const CrossMark: React.FC = () => (
  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-surface-dark">
    <Icon name="XMarkIcon" size={16} variant="solid" className="compare-cross" />
  </span>
);

const TestimonialRow: React.FC<{ data: CompareRow['testimonial'] }> = ({ data }) => {
  if (!data) return null;
  return (
    <tr className="bg-primary/[0.02]">
      <td colSpan={3} className="px-6 py-5">
        <div className="flex gap-4 items-start">
          <div className="shrink-0 mt-1">
            <svg className="w-6 h-6 text-accent opacity-60" viewBox="0 0 24 24" fill="currentColor">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm text-charcoal leading-relaxed font-light italic">
              &ldquo;{data.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <span className="text-sm font-semibold text-charcoal">— {data.author}</span>
              <span className="condition-tag text-xs px-2.5 py-1 rounded-full font-medium">
                {data.condition}
              </span>
              <span className="text-xs text-muted">
                {data.months} months as patient
              </span>
            </div>
          </div>
        </div>
      </td>
    </tr>
  );
};

const ComparisonTable: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Group rows by category
  const categories = Array.from(new Set(rows.map((r) => r.category)));

  return (
    <section id="compare" ref={sectionRef} className="py-24 px-4 md:px-6 bg-surface">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <span className="text-2xs font-bold tracking-widest2 uppercase text-muted block mb-3">
            Direct Comparison
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal leading-tight">
            Standard experience
            <br />
            <em className="text-primary not-italic">versus our standard of care.</em>
          </h2>
          <p className="text-muted mt-4 max-w-xl mx-auto text-base leading-relaxed">
            Each comparison represents what comprehensive internal medicine should provide. This is our everyday practice.
          </p>
        </div>

        {/* Table */}
        <div className="reveal reveal-delay-2 rounded-2xl overflow-hidden border border-border shadow-card">
          <table className="w-full border-collapse">
            {/* Sticky header */}
            <thead>
              <tr className="compare-sticky bg-white border-b border-border">
                <th className="px-6 py-5 text-left w-1/2">
                  <span className="text-xs font-semibold text-muted uppercase tracking-wider">
                    Comparison Area
                  </span>
                </th>
                <th className="px-5 py-5 text-center w-1/4">
                  <div className="inline-flex flex-col items-center gap-1">
                    <span className="rating-badge text-white text-xs font-bold px-3 py-1 rounded-full">
                      Veritas
                    </span>
                    <span className="text-2xs text-muted">Our Practice</span>
                  </div>
                </th>
                <th className="px-5 py-5 text-center w-1/4">
                  <div className="inline-flex flex-col items-center gap-1">
                    <span className="bg-surface-dark text-muted text-xs font-semibold px-3 py-1 rounded-full">
                      Standard
                    </span>
                    <span className="text-2xs text-muted">Typical Experience</span>
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-border">
              {categories.map((category) => {
                const catRows = rows.filter((r) => r.category === category);
                return (
                  <React.Fragment key={category}>
                    {/* Category label row */}
                    <tr className="bg-primary/[0.03]">
                      <td
                        colSpan={3}
                        className="px-6 py-3"
                      >
                        <span className="text-2xs font-bold tracking-widest uppercase text-primary">
                          {category}
                        </span>
                      </td>
                    </tr>

                    {catRows.map((row, ri) => (
                      <React.Fragment key={ri}>
                        <tr className="hover:bg-surface-dark/50 transition-colors duration-150">
                          <td className="px-6 py-4">
                            <span className="text-sm font-medium text-charcoal">
                              {row.feature}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-center">
                            {typeof row.veritas === 'boolean' ? (
                              row.veritas ? <CheckMark /> : <CrossMark />
                            ) : (
                              <span className="text-sm font-medium text-primary">
                                {row.veritas}
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-4 text-center">
                            {typeof row.typical === 'boolean' ? (
                              row.typical ? <CheckMark /> : <CrossMark />
                            ) : (
                              <span className="text-sm text-muted">{row.typical}</span>
                            )}
                          </td>
                        </tr>

                        {row.testimonial && (
                          <TestimonialRow data={row.testimonial} />
                        )}
                      </React.Fragment>
                    ))}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom note */}
        <p className="text-center text-xs text-muted mt-6">
          Data compiled from 2024 industry benchmarks, internal quality assessments, and verified patient records. All testimonials shared with written permission.
        </p>
      </div>
    </section>
  );
};

export default ComparisonTable;