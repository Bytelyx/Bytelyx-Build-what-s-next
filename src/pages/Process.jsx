import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Check,
  ArrowUpRight,
  Compass,
  Layers,
  Clock,
  Code2,
  ShieldCheck,
  Rocket,
  LineChart,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { SpecialCard } from '../components/SpecialCard';
import Ctafinal from '../components/Ctafinal.jsx';
import { PHASE_STEPS, PHASE_DETAILS } from '../data/process';

gsap.registerPlugin(ScrollTrigger);

const renderStepIcon = (iconName, size = 25, strokeWidth = 1.6, className = '') => {
  const props = { size, strokeWidth, className };

  switch (iconName) {
    case 'compass':
      return <Compass {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'code2':
      return <Code2 {...props} />;
    case 'shieldCheck':
      return <ShieldCheck {...props} />;
    case 'rocket':
      return <Rocket {...props} />;
    case 'lineChart':
      return <LineChart {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    default:
      return <Sparkles {...props} />;
  }
};

// Main component
export function Process() {
  const [activePhase, setActivePhase] = useState(null);
  const mainRef = useRef(null);
  const detailCardRef = useRef(null);

  const currentStep = activePhase
    ? PHASE_STEPS.find((step) => step.id === activePhase) || null
    : null;
  const currentDetail = activePhase ? PHASE_DETAILS[activePhase] : null;

  // Main gsap animation
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.gsap-step-card');

      gsap.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 48,
          scale: 0.96,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.gsap-step-grid',
            start: 'top 86%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.gsap-section-heading',
        {
          autoAlpha: 0,
          y: 24,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gsap-section-heading',
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, mainRef);

    return () => ctx.revert();
  }, []);

  // Detail card animation
  useEffect(() => {
    if (!activePhase || !detailCardRef.current) {
      return undefined;
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const card = detailCardRef.current;

    if (reduceMotion) {
      gsap.set(
        [
          card,
          ...card.querySelectorAll(
            '.gsap-detail-header, .gsap-detail-content, .gsap-detail-outcome, .gsap-detail-item, .gsap-detail-tool'
          ),
        ],
        {
          autoAlpha: 1,
          y: 0,
          x: 0,
          scale: 1,
        }
      );

      return undefined;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      timeline.fromTo(
        card,
        {
          autoAlpha: 0,
          y: 24,
          scale: 0.99,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
        }
      );

      timeline.fromTo(
        '.gsap-detail-header',
        {
          autoAlpha: 0,
          y: 12,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
        },
        '-=0.25'
      );

      timeline.fromTo(
        '.gsap-detail-content',
        {
          autoAlpha: 0,
          y: 12,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
        },
        '-=0.2'
      );

      timeline.fromTo(
        '.gsap-detail-outcome',
        {
          autoAlpha: 0,
          y: 10,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
        },
        '-=0.15'
      );

      timeline.fromTo(
        '.gsap-detail-item',
        {
          autoAlpha: 0,
          x: 10,
        },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.3,
          stagger: 0.045,
        },
        '-=0.2'
      );

      timeline.fromTo(
        '.gsap-detail-tool',
        {
          autoAlpha: 0,
          y: 8,
          scale: 0.97,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.25,
          stagger: 0.04,
        },
        '-=0.15'
      );
    }, card);

    return () => ctx.revert();
  }, [activePhase]);

  // Step selection
  const handleStepSelect = (stepId) => {
    setActivePhase((previous) => (previous === stepId ? null : stepId));
  };

  // Premium compact card
  const renderDetailPanel = () => {
    if (!activePhase || !currentDetail) return null;

    const stepNumber = String(
      PHASE_STEPS.findIndex((step) => step.id === activePhase) + 1
    ).padStart(2, '0');

    return (
      <div
        ref={detailCardRef}
        key={`detail-${activePhase}`}
        className="gsap-detail-card w-full min-w-0"
      >
        <SpecialCard className="bytelyx-process__detail-card group relative !flex !w-full !flex-col !overflow-hidden !rounded-2xl sm:!rounded-3xl !border !p-0">
          {/* Subtile aacent */}
          <div className="bytelyx-process__detail-top-bar absolute left-0 top-0 z-20 h-[2px] w-full" />
          <div className="bytelyx-process__detail-glow pointer-events-none absolute -right-24 -top-24 size-64 rounded-full blur-[85px]" />
          {/* Compact header */}
          <div className="gsap-detail-header bytelyx-process__detail-header relative border-b px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="bytelyx-process__detail-icon flex size-11 shrink-0 items-center justify-center rounded-xl border sm:size-14 sm:rounded-2xl">
                  {renderStepIcon(currentStep?.icon, 25, 1.6)}
                </div>
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <span className="bytelyx-process__detail-step-tag rounded-md border px-2 py-1 text-[9px] font-bold tracking-wider">
                      STEP {activePhase}
                    </span>
                    <span className="bytelyx-process__detail-phase-tag text-[9px] font-semibold uppercase tracking-wider">
                      {activePhase.startsWith('A')
                        ? 'Phase 01 · Discovery'
                        : 'Phase 02 · Engineering'}
                    </span>
                  </div>
                  <h3 className="bytelyx-process__detail-title text-base font-semibold leading-tight sm:text-xl">
                    {currentDetail.title}
                  </h3>
                </div>
              </div>
              <div className="bytelyx-process__counter-badge flex shrink-0 items-center gap-2 rounded-lg border px-2.5 py-2 sm:px-3">
                <span className="bytelyx-process__counter-num text-lg font-bold sm:text-xl">
                  {stepNumber}
                </span>
                <span className="bytelyx-process__counter-divider h-6 w-px" />
                <span className="bytelyx-process__counter-label text-[8px] font-semibold uppercase leading-3 tracking-wider sm:text-[9px]">
                  OF 08
                  <br />
                  STEPS
                </span>
              </div>
            </div>
          </div>

          {/* Compact main content */}
          <div className="relative z-10 p-4 sm:p-6 lg:p-7">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
              {/* Overview */}
              <div className="gsap-detail-content bytelyx-process__panel-box rounded-xl border p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="bytelyx-process__overview-bar h-4 w-1 rounded-full" />
                  <span className="bytelyx-process__overview-label text-[10px] font-bold uppercase tracking-[0.16em]">
                    Overview
                  </span>
                </div>
                <p className="bytelyx-process__overview-copy text-xs font-light leading-6 sm:text-[13px] sm:leading-7">
                  {currentDetail.paragraph}
                </p>
              </div>
              {/* What we do */}
              <div className="gsap-detail-content bytelyx-process__panel-box rounded-xl border p-4 sm:p-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="bytelyx-process__check-badge flex size-7 items-center justify-center rounded-lg border">
                    <Check size={14} />
                  </span>
                  <span className="bytelyx-process__panel-title text-[10px] font-bold uppercase tracking-[0.16em]">
                    {currentDetail.subtitle}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {currentDetail.items.map((item, index) => (
                    <li
                      key={`${activePhase}-${index}`}
                      className="gsap-detail-item bytelyx-process__list-item flex items-start gap-2.5 text-xs leading-5"
                    >
                      <span className="bytelyx-process__list-check mt-1 flex size-4 shrink-0 items-center justify-center rounded-full border">
                        <Check size={9} />
                      </span>
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom information */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.1fr_0.9fr]">
              <div className="gsap-detail-outcome bytelyx-process__outcome-box relative flex items-center gap-3 overflow-hidden rounded-xl border p-3.5 sm:p-4">
                <div className="bytelyx-process__outcome-icon flex size-9 shrink-0 items-center justify-center rounded-lg border">
                  <Check size={17} />
                </div>
                <div className="min-w-0">
                  <span className="bytelyx-process__outcome-label mb-1 block text-[9px] font-bold uppercase tracking-[0.15em]">
                    Deliverable & Outcome
                  </span>
                  <p className="bytelyx-process__outcome-text text-xs font-medium leading-5">
                    {currentDetail.outcome}
                  </p>
                </div>
              </div>

              {/* Tools */}
              <div className="gsap-detail-content bytelyx-process__panel-box flex flex-col justify-center rounded-xl border p-3.5 sm:p-4">
                <span className="bytelyx-process__tools-label mb-2.5 text-[9px] font-bold uppercase tracking-[0.15em]">
                  Tools & Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentDetail.tools.map((tool) => (
                    <span
                      key={tool}
                      className="gsap-detail-tool bytelyx-process__tool-chip rounded-md border px-2.5 py-1.5 text-[10px] font-medium transition-all duration-300 sm:text-[11px]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bytelyx-process__detail-footer mt-4 flex items-center justify-between gap-3 border-t pt-4">
              <span className="bytelyx-process__footer-meta text-[8px] font-bold tracking-[0.16em] sm:text-[9px]">
                BYTELYX CORE LIFECYCLE
              </span>
              <span className="bytelyx-process__footer-status inline-flex items-center gap-1.5 text-[8px] font-bold tracking-wider sm:text-[9px]">
                <span className="bytelyx-process__footer-dot size-1.5 rounded-full" />
                BUILDING WHAT&apos;S NEXT
              </span>
            </div>
          </div>
        </SpecialCard>
      </div>
    );
  };

  // MAIN JSX
  return (
    <div
      ref={mainRef}
      className="bytelyx-process flex min-h-screen w-full flex-col items-center overflow-x-hidden"
    >
      {/* Hero Section */}
      <section
        className="relative isolate mx-auto mb-16 w-full max-w-7xl overflow-hidden px-4 pt-4 text-center md:px-10 lg:px-8 lg:pt-6 xl:px-14 xl:pt-10 2xl:px-24"
        aria-label="Process introduction"
      >
        <div className="bytelyx-process__hero-glow pointer-events-none absolute -top-20 left-1/2 z-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-75 blur-[100px] md:w-[900px]" />
        <h1 className="relative z-10 mx-auto w-full text-3xl font-medium leading-tight md:text-5xl lg:mb-2 lg:w-4/5 lg:text-5xl 2xl:text-7xl">
          <span className="bytelyx-process__hero-title block bg-clip-text py-2 text-transparent">
            A Transparent Process. A Reliable{' '}
            <span className="bytelyx-process__hero-accent bg-clip-text text-transparent">
              Partner.
            </span>
          </span>
        </h1>
        <div className="group relative isolate space-y-6 py-4 pb-10 md:pb-14 lg:space-y-12 lg:py-8 lg:pb-16">
          <p className="bytelyx-process__hero-subtitle relative z-10 mx-auto mb-8 max-w-2xl text-xs font-light leading-6 md:text-xl lg:mb-8 lg:text-base">
            From the first conversation to final launch, we follow a clear, collaborative process that keeps your project on track and your vision at the center.
          </p>
          <div className="bytelyx-process__orb-circle pointer-events-none absolute -bottom-36 left-1/2 z-0 size-40 -translate-x-1/2 rounded-full opacity-70 blur-2xl transition-transform duration-1000 group-hover:scale-125 lg:-bottom-40 lg:size-48 lg:blur-3xl xl:-bottom-80 xl:size-80 xl:blur-[100px]" />
          <div className="bytelyx-process__orb-halo pointer-events-none absolute bottom-0 left-1/2 z-0 h-64 w-3/4 -translate-x-1/2 rounded-[50%] opacity-90 blur-[60px]" />
          <div className="bytelyx-process__hero-line pointer-events-none absolute bottom-0 left-1/2 z-20 h-[2px] w-3/4 -translate-x-1/2" />
        </div>
      </section>

      {/* Process section */}
      <section className="relative isolate w-full overflow-hidden px-6 pb-36 md:px-12 lg:px-16 xl:px-20">
        <div className="bytelyx-process__ambient-left pointer-events-none absolute -left-40 top-1/4 -z-10 size-[550px] rounded-full blur-[130px]" />
        <div className="bytelyx-process__ambient-right pointer-events-none absolute -right-40 top-1/2 -z-10 size-[550px] rounded-full blur-[130px]" />
        <div className="mx-auto w-full max-w-7xl">
          {/* Section Header */}
          <div className="gsap-section-heading mb-16 flex flex-col items-center justify-center text-center">
            <div className="bytelyx-process__eyebrow bottomBorder mb-4 inline-flex items-center rounded-full border px-3.5 py-1.5 shadow-sm">
              <span className="bytelyx-process__eyebrow-dot me-2 size-2 rounded-full" />
              <span className="bytelyx-process__eyebrow-text bg-clip-text text-xs font-semibold uppercase tracking-wider text-transparent">
                ByteLyx Methodology
              </span>
            </div>
            <h2 className="bytelyx-process__heading mb-5 text-3xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              From Vision to{' '}
              <span className="bytelyx-process__heading-accent bg-clip-text text-transparent">
                Production.
              </span>
            </h2>
            <p className="bytelyx-process__subtitle max-w-3xl text-xs font-light leading-relaxed md:text-base">
              Every great product starts with an idea. We engineer clarity through an iterative, transparent 8-step lifecycle ensuring high velocity and zero friction.
            </p>
            <div className="bytelyx-process__milestone-pill mt-8 inline-flex items-center gap-4 rounded-2xl border px-6 py-3 backdrop-blur-md">
              <span className="bytelyx-process__milestone-num bg-clip-text text-3xl font-bold tracking-tight text-transparent">
                08
              </span>
              <div className="bytelyx-process__milestone-divider border-l pl-4 text-left">
                <p className="bytelyx-process__milestone-title text-xs font-semibold">
                  Defined Milestones
                </p>
                <p className="bytelyx-process__milestone-sub text-[11px]">
                  One Continuous Flow
                </p>
              </div>
            </div>
          </div>

          {/* Phase bars */}
          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="bytelyx-process__phase-card bytelyx-process__phase-card--one flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 backdrop-blur-md sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="bytelyx-process__phase-bar bytelyx-process__phase-bar--one h-6 w-1 shrink-0 rounded-full" />
                <span className="bytelyx-process__phase-label bytelyx-process__phase-label--one text-[10px] font-bold uppercase tracking-wider sm:text-xs">
                  Phase 01: Discovery, Architecture & Planning
                </span>
              </div>
              <span className="bytelyx-process__phase-tag bytelyx-process__phase-tag--one shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold">
                03 Steps
              </span>
            </div>
            <div className="bytelyx-process__phase-card bytelyx-process__phase-card--two flex items-center justify-between gap-3 rounded-2xl border px-4 py-4 backdrop-blur-md sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="bytelyx-process__phase-bar bytelyx-process__phase-bar--two h-6 w-1 shrink-0 rounded-full" />
                <span className="bytelyx-process__phase-label bytelyx-process__phase-label--two text-[10px] font-bold uppercase tracking-wider sm:text-xs">
                  Phase 02: Engineering, Deployment & Longevity
                </span>
              </div>
              <span className="bytelyx-process__phase-tag bytelyx-process__phase-tag--two shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold">
                05 Steps
              </span>
            </div>
          </div>

          {/* Step grid + inline detail panel */}
          <div className="gsap-step-grid mb-16 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PHASE_STEPS.map((step, index) => {
              const isActive = activePhase === step.id;
              return (
                <React.Fragment key={step.id}>
                  {/* Step card */}
                  <div className="gsap-step-card h-full min-w-0">
                    <SpecialCard
                      className={`bytelyx-process__step-card group relative !flex !h-full !min-h-[340px] sm:!min-h-[390px] w-full !flex-col !overflow-hidden !p-0 transition-all duration-500 ease-out hover:-translate-y-2 ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      {/* Active accent */}
                      {isActive && (
                        <div className="bytelyx-process__step-active-bar pointer-events-none absolute left-0 top-0 z-30 h-[3px] w-full" />
                      )}

                      {/* Icon header */}
                      <div className="bytelyx-process__icon-header relative flex h-[145px] min-h-[145px] w-full shrink-0 items-center justify-center overflow-hidden border-b sm:h-[165px] sm:min-h-[165px]">
                        <div className="bytelyx-process__icon-radial pointer-events-none absolute inset-0" />
                        <div className="pointer-events-none absolute inset-0 opacity-30">
                          <div className="bytelyx-process__crosshair-h absolute left-0 top-1/2 h-px w-full" />
                          <div className="bytelyx-process__crosshair-v absolute left-1/2 top-0 h-full w-px" />
                        </div>
                        {/* Step number */}
                        <span className="bytelyx-process__step-num absolute right-4 top-4 z-20 flex h-7 min-w-9 items-center justify-center rounded-lg border px-2 text-[11px] font-bold tracking-wider shadow-lg sm:right-5 sm:top-5">
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        {/* Centered icon */}
                        <div className="bytelyx-process__icon-box relative z-10 mt-5 flex size-16 items-center justify-center rounded-2xl border transition-all duration-500 group-hover:scale-110 sm:size-20">
                          {renderStepIcon(step.icon, 30, 1.5, 'sm:hidden')}
                          {renderStepIcon(step.icon, 36, 1.5, 'hidden sm:block')}
                        </div>
                      </div>

                      {/* CARD CONTENT */}
                      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
                        <div className="flex-1">
                          <p className="bytelyx-process__card-phase mb-2 text-[10px] font-bold uppercase tracking-[0.16em]">
                            {step.phase === 'A'
                              ? 'Discovery & Strategy'
                              : 'Engineering & Growth'}
                          </p>
                          <h3 className="bytelyx-process__card-title mb-3 line-clamp-2 text-base font-semibold leading-relaxed transition-colors duration-300">
                            {step.title}
                          </h3>
                          <p className="bytelyx-process__card-copy text-xs font-light leading-6 transition-colors duration-300 sm:text-[13px]">
                            {step.description}
                          </p>
                        </div>

                        {/* EXPLORE BUTTON */}
                        <button
                          type="button"
                          onClick={() => handleStepSelect(step.id)}
                          aria-expanded={isActive}
                          aria-controls={isActive ? `detail-${step.id}` : undefined}
                          aria-pressed={isActive}
                          aria-label={`${isActive ? 'Close' : 'Explore'} step ${index + 1}: ${step.title}`}
                          className={`bytelyx-process__explore-btn mt-5 flex w-full items-center justify-between border-t pt-4 text-left transition-colors duration-300 ${
                            isActive ? 'is-active' : ''
                          }`}
                        >
                          <span className="text-xs font-bold uppercase tracking-wider">
                            {isActive ? 'Close Details' : 'Explore Step'}
                          </span>
                          <ArrowUpRight
                            size={17}
                            className={`bytelyx-process__explore-arrow transition-transform duration-300 ${
                              isActive ? 'is-active' : ''
                            }`}
                          />
                        </button>
                      </div>
                    </SpecialCard>
                  </div>

                  {/* EXPANDED DETAIL PANEL */}
                  {isActive && (
                    <div id={`detail-${step.id}`} className="col-span-full w-full min-w-0">
                      {renderDetailPanel()}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* READY TO START */}
      <Ctafinal />
    </div>
  );
}

export default Process;