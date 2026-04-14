'use client';

import React, { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel: string;
  note: string;
  decimals?: number;
}

const stats: Stat[] = [
  {
    value: 48,
    suffix: ' min',
    label: 'Typical consultation',
    sublabel: 'compared to 15-minute standard',
    note: 'Based on 2024 practice analysis',
  },
  {
    value: 92,
    suffix: '%',
    label: 'Diagnostic clarity',
    sublabel: 'for multi-factorial conditions',
    note: 'Reviewed cases with prior inconclusive workups',
  },
  {
    value: 89,
    suffix: '%',
    label: 'Continued engagement',
    sublabel: 'following initial assessment',
    note: 'Measured over 24-month period',
  },
  {
    value: 3.8,
    suffix: ' hrs',
    label: 'Message response time',
    sublabel: 'for clinical inquiries',
    note: 'Via secure patient communication platform',
    decimals: 1,
  },
];

function useCountUp(target: number, decimals = 0, triggered: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, target);
      setCount(parseFloat(current.toFixed(decimals)));
      if (step >= steps) {
        setCount(target);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, decimals, triggered]);

  return count;
}

const StatCard: React.FC<{ stat: Stat; index: number; triggered: boolean }> = ({
  stat,
  index,
  triggered,
}) => {
  const count = useCountUp(stat.value, stat.decimals ?? 0, triggered);

  return (
    <div
      className="reveal flex flex-col gap-3 py-10 px-6 border-b border-r border-border last:border-r-0 md:border-b-0"
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-baseline gap-1">
        {stat.prefix && (
          <span className="font-display text-3xl font-light text-muted">{stat.prefix}</span>
        )}
        <span className="font-display text-5xl md:text-6xl font-light text-charcoal leading-none tracking-tight stat-number">
          {stat.decimals ? count.toFixed(stat.decimals) : Math.floor(count)}
        </span>
        <span className="font-display text-2xl font-light text-primary">{stat.suffix}</span>
      </div>

      <div>
        <p className="text-base font-semibold text-charcoal">{stat.label}</p>
        <p className="text-sm text-muted mt-0.5">{stat.sublabel}</p>
      </div>

      <p className="text-2xs text-muted/60 font-medium uppercase tracking-widest border-t border-border pt-3 mt-auto">
        {stat.note}
      </p>
    </div>
  );
};

const StatsImpact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTriggered(true);
            // Reveal animation
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white border-y border-border">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="px-6 pt-20 pb-10 border-b border-border">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <span className="text-2xs font-bold tracking-widest2 uppercase text-muted">
                Performance Metrics
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-light text-charcoal mt-2 leading-tight">
                The difference attentive care
                <br />
                <em className="text-primary not-italic">makes in practice.</em>
              </h2>
            </div>
            <p className="text-sm text-muted max-w-xs leading-relaxed self-end">
              Beyond testimonials, these figures reflect our commitment to thorough, responsive medical care.
            </p>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-x divide-border">
          {stats.map((stat, i) => (
            <StatCard key={i} stat={stat} index={i} triggered={triggered} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsImpact;