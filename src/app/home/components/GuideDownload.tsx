'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface GuideItem {
  title: string;
  description: string;
  icon: 'DocumentTextIcon' | 'ClipboardDocumentListIcon' | 'BeakerIcon' | 'ChatBubbleLeftRightIcon';
}

const guideContents: GuideItem[] = [
  {
    title: 'Your initial consultation: what to anticipate',
    description: 'A step-by-step overview of our comprehensive intake — from health history discussion through examination, with time estimates for each phase.',
    icon: 'DocumentTextIcon',
  },
  {
    title: 'Preparing your medication overview',
    description: 'A downloadable template to organize your prescriptions, supplements, dosages, and prescribing physicians in one clear format.',
    icon: 'ClipboardDocumentListIcon',
  },
  {
    title: 'Understanding our diagnostic approach',
    description: 'The specific assessments we commonly include and why they matter for building your complete health picture.',
    icon: 'BeakerIcon',
  },
  {
    title: 'Communicating your health story effectively',
    description: 'Guidance on articulating symptoms, patterns, and concerns so your physician can develop insights from your first meeting.',
    icon: 'ChatBubbleLeftRightIcon',
  },
];

const GuideDownload: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !email) return;
    setLoading(true);
    // Mock submit handler — connect to backend/email service here
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="guide"
      ref={sectionRef}
      className="py-28 px-4 md:px-6 bg-primary grain-overlay relative overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Guide contents */}
          <div>
            <div className="reveal">
              <span className="text-2xs font-bold tracking-widest2 uppercase text-white/60 block mb-3">
                Complimentary Resource
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-light text-white leading-tight">
                Your Welcome Guide.
              </h2>
              <p className="text-white/70 mt-4 text-base leading-relaxed max-w-md">
                We created this because many patients arrive unsure what to prepare or expect. Healthcare rarely explains how to make the most of your visit — we want to change that.
              </p>
            </div>

            <div className="mt-12 space-y-5">
              {guideContents.map((item, i) => (
                <div
                  key={i}
                  className="reveal flex items-start gap-4"
                  style={{ transitionDelay: `${(i + 1) * 0.1}s` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon name={item.icon} size={18} variant="outline" className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/60 mt-1 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust note */}
            <div className="mt-12 reveal reveal-delay-5 flex items-center gap-2">
              <Icon name="LockClosedIcon" size={14} variant="outline" className="text-white/50" />
              <p className="text-xs text-white/50">
                Name and email only. No external marketing. Unsubscribe anytime.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal reveal-delay-2">
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl">
              {!submitted ? (
                <>
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-4">
                      <Icon name="ArrowDownTrayIcon" size={14} variant="outline" className="text-accent" />
                      <span className="text-xs font-semibold text-accent">Complimentary PDF</span>
                    </div>
                    <h3 className="font-display text-2xl font-medium text-charcoal leading-tight">
                      Request Your Welcome Guide
                    </h3>
                    <p className="text-sm text-muted mt-2 leading-relaxed">
                      Sixteen pages of practical guidance from our clinical team. No promotional content.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="guide-form space-y-4">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider"
                      >
                        First Name
                      </label>
                      <input
                        id="firstName"
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Alexandra"
                        required
                        className="w-full px-4 py-3 rounded-lg text-sm text-charcoal placeholder:text-muted/50 font-medium"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-charcoal mb-1.5 uppercase tracking-wider"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full px-4 py-3 rounded-lg text-sm text-charcoal placeholder:text-muted/50 font-medium"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full py-4 rounded-lg font-semibold text-base flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin w-4 h-4 text-white" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Preparing your guide…
                        </>
                      ) : (
                        <>
                          <Icon name="ArrowDownTrayIcon" size={18} variant="outline" className="text-white" />
                          Send My Guide
                        </>
                      )}
                    </button>
                  </form>

                  <div className="section-rule my-6" />

                  <p className="text-center text-xs text-muted">
                    Prefer to learn more first?{' '}
                    <a href="#compare" className="text-primary font-semibold hover:underline">
                      Explore our approach →
                    </a>
                  </p>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5">
                    <Icon name="CheckIcon" size={28} variant="solid" className="text-primary" />
                  </div>
                  <h3 className="font-display text-2xl font-medium text-charcoal mb-2">
                    Coming your way, {firstName}.
                  </h3>
                  <p className="text-sm text-muted leading-relaxed max-w-xs mx-auto">
                    Check your inbox — the guide should arrive shortly. Meanwhile, see how our approach differs.
                  </p>
                  <a
                    href="#compare"
                    className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-primary hover:underline"
                  >
                    View the comparison
                    <Icon name="ArrowRightIcon" size={14} variant="outline" className="text-primary" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuideDownload;