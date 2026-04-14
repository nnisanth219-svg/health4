'use client';

import React, { useEffect, useRef } from 'react';

interface Testimonial {
  quote: string;
  author: string;
  location: string;
  condition: string;
  months: number;
  rating: number;
  featured?: boolean;
}

const testimonials: Testimonial[] = [
  {
    quote:
      'After consulting with six different providers about my persistent symptoms, Dr. Chen was the first to recognize the connection between my energy levels, metabolic shifts, and circadian rhythm. Within two appointments, we had clarity and a path forward.',
    author: 'Rebecca T.',
    location: 'Seattle, WA',
    condition: 'Complex hormonal + fatigue presentation',
    months: 20,
    rating: 5,
    featured: true,
  },
  {
    quote:
      'At seventy-two with multiple prescriptions, I needed a physician who would truly review my records. Dr. Martinez personally contacted my endocrinologist. That level of collaboration was unprecedented in my experience.',
    author: 'Arthur M.',
    location: 'Bellevue, WA',
    condition: 'Multi-specialist coordination',
    months: 14,
    rating: 5,
  },
  {
    quote:
      'Three emergency department visits offered no answers. Dr. Patel ran targeted diagnostics on my first appointment that revealed the underlying issue. I wish I had found this practice sooner.',
    author: 'Ananya R.',
    location: 'Redmond, WA',
    condition: 'Unexplained inflammatory markers',
    months: 7,
    rating: 5,
  },
  {
    quote:
      'The responsiveness through the portal is genuinely impressive. I submitted a concern at 8 PM regarding a medication interaction and received a thorough clinical response before morning.',
    author: 'Jonathan H.',
    location: 'Seattle, WA',
    condition: 'Cardiovascular risk management',
    months: 32,
    rating: 5,
  },
  {
    quote:
      'Dr. Williams approaches laboratory results with analytical precision — examining patterns and trends rather than simply flagging values outside reference ranges.',
    author: 'Margaret L.',
    location: 'Kirkland, WA',
    condition: 'Metabolic dysfunction + thyroid optimization',
    months: 17,
    rating: 5,
  },
  {
    quote:
      'I brought a detailed three-page health narrative. Dr. Singh reviewed every entry, posed clarifying questions, and connected details others had overlooked. That depth of attention was remarkable.',
    author: 'Helen K.',
    location: 'Seattle, WA',
    condition: 'Chronic discomfort + metabolic irregularities',
    months: 10,
    rating: 5,
    featured: true,
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex items-center gap-0.5">
    {Array.from({ length: rating }).map((_, i) => (
      <svg key={i} className="w-4 h-4 star-filled" viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const TestimonialsMosaic: React.FC = () => {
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

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 px-4 md:px-6 bg-white border-t border-border"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="reveal">
            <span className="text-2xs font-bold tracking-widest uppercase text-muted block mb-3">
              Patient Experiences
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal leading-tight">
              Shared from those we've served.
            </h2>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="flex items-center gap-3 bg-surface-dark rounded-2xl px-5 py-4">
              <div>
                <p className="font-display text-3xl font-light text-charcoal">4.94</p>
                <StarRating rating={5} />
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-sm font-semibold text-charcoal">980+ evaluations</p>
                <p className="text-xs text-muted mt-0.5">Verified patient feedback</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mosaic grid — asymmetric bento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Featured — spans 2 cols */}
          {testimonials
            .filter((t) => t.featured)
            .slice(0, 1)
            .map((t, i) => (
              <div
                key={i}
                className="testimonial-card reveal rounded-2xl p-7 md:col-span-2 flex flex-col justify-between"
              >
                <div>
                  <StarRating rating={t.rating} />
                  <blockquote className="font-display text-xl md:text-2xl font-light text-charcoal leading-relaxed mt-4 italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="flex items-center justify-between mt-6 pt-5 border-t border-border flex-wrap gap-3">
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{t.author}</p>
                    <p className="text-xs text-muted mt-0.5">{t.location}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="condition-tag text-xs px-2.5 py-1 rounded-full font-medium">
                      {t.condition}
                    </span>
                    <span className="text-xs text-muted bg-surface-dark px-2.5 py-1 rounded-full">
                      {t.months} months as patient
                    </span>
                  </div>
                </div>
              </div>
            ))}

          {/* Regular cards */}
          {testimonials
            .filter((t) => !t.featured)
            .slice(0, 2)
            .map((t, i) => (
              <div
                key={i}
                className={`testimonial-card reveal rounded-2xl p-6 flex flex-col justify-between`}
                style={{ transitionDelay: `${(i + 1) * 0.12}s` }}
              >
                <div>
                  <StarRating rating={t.rating} />
                  <blockquote className="text-sm text-charcoal leading-relaxed mt-3 font-light italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-5 pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-charcoal">{t.author}</p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="condition-tag text-xs px-2 py-0.5 rounded-full font-medium">
                      {t.condition}
                    </span>
                    <span className="text-xs text-muted">{t.months} mo.</span>
                  </div>
                </div>
              </div>
            ))}

          {/* Second featured */}
          {testimonials
            .filter((t) => t.featured)
            .slice(1, 2)
            .map((t, i) => (
              <div
                key={i}
                className="testimonial-card reveal reveal-delay-3 rounded-2xl p-7 md:col-span-2 flex flex-col justify-between"
              >
                <div>
                  <StarRating rating={t.rating} />
                  <blockquote className="font-display text-xl font-light text-charcoal leading-relaxed mt-4 italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="flex items-center justify-between mt-6 pt-5 border-t border-border flex-wrap gap-3">
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{t.author}</p>
                    <p className="text-xs text-muted mt-0.5">{t.location}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="condition-tag text-xs px-2.5 py-1 rounded-full font-medium">
                      {t.condition}
                    </span>
                    <span className="text-xs text-muted bg-surface-dark px-2.5 py-1 rounded-full">
                      {t.months} months as patient
                    </span>
                  </div>
                </div>
              </div>
            ))}

          {/* Last 2 regular cards */}
          {testimonials
            .filter((t) => !t.featured)
            .slice(2, 4)
            .map((t, i) => (
              <div
                key={i}
                className="testimonial-card reveal rounded-2xl p-6 flex flex-col justify-between"
                style={{ transitionDelay: `${(i + 3) * 0.1}s` }}
              >
                <div>
                  <StarRating rating={t.rating} />
                  <blockquote className="text-sm text-charcoal leading-relaxed mt-3 font-light italic">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                </div>
                <div className="mt-5 pt-4 border-t border-border">
                  <p className="text-sm font-semibold text-charcoal">{t.author}</p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="condition-tag text-xs px-2 py-0.5 rounded-full font-medium">
                      {t.condition}
                    </span>
                    <span className="text-xs text-muted">{t.months} mo.</span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsMosaic;