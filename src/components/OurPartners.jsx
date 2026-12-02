import React, { useEffect, useState } from 'react';
import { SpecialCard } from './SpecialCard';
import { Star, Quote } from 'lucide-react';

export function OurPartners() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'James Carter',
      role: 'Marketing Director, Innolystic',
      quote:
        '“Bytelyx’s intelligent digital tools transformed how we operate, saving hours of manual workflow and driving our productivity forward.”',
      avatar: '/images/projects/ourPartner1.avif',
      rating: 5,
    },
    {
      name: 'Emily Zhang',
      role: 'CEO, FutureSync Global',
      quote:
        '“The team at Bytelyx delivered outstanding results, elevating our platform performance and operational efficiency beyond what we imagined!”',
      avatar: '/images/projects/ourPartner2.avif',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Founder & CTO, NexGen Ventures',
      quote:
        '“Bytelyx’s engineering excellence, transparency, and agility helped us build and launch our mission-critical fintech solution ahead of schedule.”',
      avatar: '/images/projects/ourPartner3.avif',
      rating: 5,
    },
  ];

  // Automatically switch testimonial every 5 seconds.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [testimonials.length]);

  const current = testimonials[currentIndex];

  return (
    <section className="bytelyx-partners relative mx-auto w-full overflow-hidden py-20 sm:py-24 lg:py-28" aria-label="Partner Testimonials">
      {/* Ambient Background Glow */}
      <div className="bytelyx-partners__bg-glow pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[350px] rounded-full blur-[120px]" />
      {/* Section Heading */}
      <div className="relative z-10 mx-auto mb-12 max-w-3xl text-center sm:mb-16">
        <span className="bytelyx-partners__eyebrow inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs font-semibold tracking-wider mb-6">
          <span className="bytelyx-partners__eyebrow-dot size-1.5 rounded-full animate-pulse" />
          TESTIMONIALS
        </span>

        <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          <span className="bytelyx-partners__heading-primary bg-clip-text text-transparent">
            From Our{' '}
          </span>
          <span className="bytelyx-home__accent-gradient bg-clip-text text-transparent">
            Partners
          </span>
        </h2>

        <p className="bytelyx-partners__subtitle mx-auto mt-5 max-w-2xl text-sm leading-7 sm:text-base">
          Our clients’ success is our greatest achievement. Here's what founders, teams, and partners say about working with Bytelyx.
        </p>

        <div className="bytelyx-partners__divider-accent mx-auto mt-8 h-px w-20" />
      </div>

      {/* Testimonial Card */}
      <div className="bytelyx-partners__card-wrap relative z-10 mx-auto w-full">
        <SpecialCard className="relative overflow-hidden !p-0">
          <div className="relative overflow-hidden rounded-[inherit] p-6 sm:p-10 lg:p-12">

            {/* Decorative Glow */}
            <div className="bytelyx-partners__glow-top pointer-events-none absolute -right-24 -top-24 size-64 rounded-full blur-[90px]" />
            <div className="bytelyx-partners__glow-bottom pointer-events-none absolute -bottom-24 -left-24 size-64 rounded-full blur-[90px]" />

            {/* Quote Icon & Rating */}
            <div className="relative mb-16 sm:mb-20 flex items-center justify-between">
              <div className="bytelyx-partners__quote-box flex size-12 items-center justify-center rounded-2xl border">
                <Quote className="bytelyx-partners__quote-icon size-5" />
              </div>
              <div className="flex items-center gap-1.5">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="bytelyx-partners__star size-4 fill-current"/>
                ))}
              </div>
            </div>

            {/* Quote Text */}
            <div className="relative min-h-[120px]">
              <p key={currentIndex} className="bytelyx-partners__quote-text text-lg font-light italic leading-relaxed sm:text-xl lg:text-2xl">
                {current.quote}
              </p>
            </div>

            {/* Divider */}
            <div className="bytelyx-partners__divider-card my-8 h-px w-full" />
            {/* Author Details */}
            <div className="relative flex flex-wrap items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="bytelyx-partners__avatar size-14 rounded-full border-2 object-cover sm:size-16"
                />
                <div>
                  <h3 className="bytelyx-partners__author-name text-base font-bold sm:text-lg">
                    {current.name}
                  </h3>
                  <p className="bytelyx-partners__author-role mt-1 text-xs font-medium sm:text-sm">
                    {current.role}
                  </p>
                </div>
              </div>
              <span className="bytelyx-partners__counter text-xs font-semibold tracking-[0.2em]">
                0{currentIndex + 1} / 0{testimonials.length}
              </span>
            </div>
          </div>
        </SpecialCard>
        {/* Automatic Progress Indicator */}
        <div className="bytelyx-partners__progress-group mx-auto mt-9 flex items-center gap-2">
          {testimonials.map((_, idx) => {
            const stateClass =
              idx === currentIndex
                ? 'is-active'
                : idx < currentIndex
                  ? 'is-done'
                  : 'is-pending';

            return (
              <div key={idx} className="bytelyx-partners__progress-track relative h-[3px] flex-1 overflow-hidden rounded-full">
                <div key={`${currentIndex}-${idx}`} className={`bytelyx-partners__progress-fill absolute inset-y-0 left-0 rounded-full ${stateClass}`}/>
              </div>
            );
          })}
        </div>
        <p className="bytelyx-partners__caption mt-4 text-center text-[10px] font-medium tracking-[0.2em] uppercase">
          Client Stories
        </p>
      </div>
      {/* Bottom Decorative Line */}
      <div className="bytelyx-partners__bottom-line pointer-events-none relative mx-auto mt-20 h-px w-3/4 max-w-2xl" />
    </section>
  );
}

export default OurPartners;