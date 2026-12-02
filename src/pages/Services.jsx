import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Ctafinal from '../components/Ctafinal.jsx';
import { Cpu, Sparkles, Layers, Code2 } from 'lucide-react';
import { CODE_EDITOR_LINES, SERVICES_LIST, SERVICE_FAQS } from '../data/services';

const serviceCardClass =
  'bytelyx-services__card group relative isolate grid min-h-[320px] grid-cols-1 items-center gap-5 overflow-hidden rounded-[28px] border p-5 transition-all duration-500 ease-out hover:-translate-y-2 md:grid-cols-2 md:gap-6 lg:min-h-[350px] lg:p-7';
const iconBaseClass =
  'bytelyx-services__card-icon flex size-12 shrink-0 items-center justify-center rounded-2xl transition-all duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3';

const renderServiceIcon = (iconName) => {
  switch (iconName) {
    case 'cpu':
      return <Cpu size={25} />;
    case 'sparkles':
      return <Sparkles size={25} />;
    case 'layers':
      return <Layers size={25} />;
    case 'code2':
      return <Code2 size={25} />;
    default:
      return null;
  }
};

export function Services() {
  const heroHeadingRef = useRef(null);
  const heroSubtitleRef = useRef(null);
  const codeLinesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      if (heroHeadingRef.current) {
        heroTl.fromTo(
          heroHeadingRef.current,
          { opacity: 0, y: 35, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            delay: 0.1,
          }
        );
      }

      if (heroSubtitleRef.current) {
        heroTl.fromTo(
          heroSubtitleRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.7'
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // Reveal code editor lines on scroll.
  useEffect(() => {
    const container = codeLinesRef.current;
    if (!container) return;

    const lines = container.querySelectorAll('.code-editor-line');
    if (!lines.length) return;

    gsap.set(lines, { autoAlpha: 0, y: 8 });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        gsap.to(lines, {
          autoAlpha: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.16,
          ease: 'power2.out',
          clearProps: 'transform,visibility,opacity',
        });

        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bytelyx-services flex w-full flex-col items-center">
      {/* HERO SECTION */}
      <section
        className="relative isolate mx-auto mb-16 w-full max-w-7xl overflow-hidden px-4 pt-4 text-center md:px-10 lg:px-8 lg:pt-6 xl:px-14 xl:pt-10 2xl:px-24 2.5xl:px-32 3xl:container 3xl:px-48"
        aria-label="Hero"
      >
        <div className="bytelyx-services__hero-glow pointer-events-none absolute -top-20 left-1/2 z-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-75 blur-[100px] md:w-[900px]" />
        <h1
          ref={heroHeadingRef}
          className="relative z-10 mx-auto w-full text-3xl font-medium leading-tight md:text-5xl lg:mb-2 lg:w-4/5 lg:text-5xl 2xl:text-7xl 3xl:mb-16 2.5xl:mb-12"
        >
          <span className="bytelyx-services__hero-title block bg-clip-text py-2 text-transparent">
            Bringing Your Vision to Life with{' '}
            <span className="bytelyx-home__accent-gradient bg-clip-text text-transparent">
              Unmatched Expertise.
            </span>
          </span>
        </h1>

        <div className="group relative isolate space-y-6 py-4 pb-10 md:pb-14 lg:space-y-12 lg:py-8 lg:pb-16 3xl:space-y-16">
          <p
            ref={heroSubtitleRef}
            className="bytelyx-services__hero-subtitle relative z-10 mx-auto mb-8 max-w-2xl text-xs font-light leading-6 md:text-xl lg:mb-8 lg:text-base 3xl:mb-16"
          >
            We build exceptional digital products that bring ideas to life.
          </p>
          <div className="bytelyx-services__orb-circle pointer-events-none absolute -bottom-36 left-1/2 z-0 size-40 -translate-x-1/2 rounded-full opacity-70 blur-2xl transition-transform duration-1000 group-hover:scale-125 lg:-bottom-40 lg:size-48 lg:blur-3xl xl:-bottom-80 xl:size-80 xl:blur-[100px]" />
          <div className="bytelyx-services__orb-halo pointer-events-none absolute bottom-0 left-1/2 z-0 h-64 w-3/4 -translate-x-1/2 rounded-[50%] opacity-90 blur-[60px]" />
          <div className="bytelyx-services__hero-line pointer-events-none absolute bottom-0 left-1/2 z-20 h-[2px] w-3/4 -translate-x-1/2" />
        </div>
      </section>

      {/* CODE EDITOR SECTION */}
      <section
        aria-label="ByteLyx Code Editor"
        className="bytelyx-services__editor-section relative mb-16 w-full"
      >
        <div className="bytelyx-services__editor-shell">
          <div className="bytelyx-services__editor-bg">
            <div className="bytelyx-services__editor-beam-left" />
            <div className="bytelyx-services__editor-line-left" />
            <div className="bytelyx-services__editor-beam-right" />
            <div className="bytelyx-services__editor-line-right" />
            <div className="bytelyx-services__editor-vignette" />
          </div>

          <div className="bytelyx-services__editor-stage">
            <div className="bytelyx-services__editor-window">
              <div className="bytelyx-services__editor-toolbar">
                <span className="bytelyx-services__dot bytelyx-services__dot--red" />
                <span className="bytelyx-services__dot bytelyx-services__dot--yellow" />
                <span className="bytelyx-services__dot bytelyx-services__dot--green" />
              </div>

              <div className="bytelyx-services__editor-body">
                <div ref={codeLinesRef} className="bytelyx-services__code-box">
                  {CODE_EDITOR_LINES.map((line) => (
                    <div key={line.lineNumber} className="code-editor-line bytelyx-services__code-line">
                      <span className="bytelyx-services__line-num">
                        {line.lineNumber}
                      </span>
                      <span>
                        {line.tokens.map((token, idx) => (
                          <span key={idx} style={{ color: token.color }}>
                            {token.text}
                          </span>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bytelyx-services__editor-fade-inner" />
            </div>
          </div>

          <div className="bytelyx-services__editor-fade-outer" />
        </div>
      </section>

      {/* OUR SERVICES */}
      <section
        aria-labelledby="our-services-heading"
        className="bytelyx-services__grid-section relative mx-auto mb-16 mt-2 w-full px-4 py-8 sm:px-6 md:px-10 lg:px-12"
      >
        <div className="mb-10 text-center">
          <div className="bytelyx-services__pill mb-3 inline-flex items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold">
            <span className="bytelyx-services__pill-dot size-2 rounded-full" />
            Our Services
          </div>

          <h2 id="our-services-heading" className="bytelyx-services__heading text-4xl font-bold tracking-tight md:text-5xl">
            Our{' '}
            <span className="bytelyx-home__accent-gradient bg-clip-text text-transparent">
              Services
            </span>
          </h2>

          <p className="bytelyx-services__subtitle mx-auto mt-3 max-w-2xl text-sm leading-relaxed md:text-lg">
            Practical digital solutions designed to help your business grow.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {SERVICES_LIST.map((service) => (
            <article key={service.id} className={serviceCardClass}>
              <div className="relative z-10 flex min-w-0 flex-col justify-center">
                <div className="mb-4 flex flex-col items-start gap-3 xl:flex-row xl:items-center">
                  <span className={`${iconBaseClass} ${service.iconClass}`}>
                    {renderServiceIcon(service.icon)}
                  </span>
                  <h3 className="bytelyx-services__card-title text-lg font-bold tracking-tight transition-colors duration-300 xl:text-xl">
                    {service.title}
                  </h3>
                </div>
                <p className="bytelyx-services__card-copy text-sm leading-6">{service.description}</p>
              </div>
              <div className="bytelyx-services__card-media relative z-10 flex min-h-[210px] min-w-0 items-center justify-center overflow-hidden rounded-2xl border p-3 md:min-h-[240px]">
                <div className={service.glowClass} />
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  className={service.imageClass}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section
        aria-labelledby="faq-heading"
        className="relative mx-auto mb-20 mt-4 w-full max-w-[1100px] overflow-hidden px-4 py-12 sm:px-6 md:px-10 lg:py-16"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-80 w-[80%] -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-[110px]" />
        <div className="pointer-events-none absolute right-0 top-20 -z-10 size-48 rounded-full bg-blue-600/[0.08] blur-[90px]" />
        <div className="mb-12 text-center">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-gradient-to-r from-cyan-400/[0.10] to-blue-500/[0.08] px-5 py-2 shadow-[0_0_25px_rgba(0,195,222,0.06)]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan-400 opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan-300" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
              Got Questions?
            </span>
          </div>
          <h2
            id="faq-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Frequently Asked
            <span className="mt-1 block bg-gradient-to-r from-[#307FE2] to-[#05C3DE] bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 md:text-base">
            Everything you need to know about our services, process, and how we can bring your ideas to life.
          </p>
          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400/60" />
            <span className="size-1.5 rotate-45 border border-cyan-300 bg-cyan-400/30" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400/60" />
          </div>
        </div>

        {/* FAQ Items */}
        <div className="mx-auto max-w-[900px] space-y-4">
          {SERVICE_FAQS.map((faq, index) => (
            <details
              key={faq.question}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#0B1D31]/95 via-[#071729]/95 to-[#04101E]/95 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-500 hover:border-cyan-400/35 hover:shadow-[0_12px_35px_rgba(0,195,222,0.07)] open:border-cyan-400/35 open:shadow-[0_12px_40px_rgba(0,195,222,0.08)]"
            >
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent opacity-0 transition-opacity duration-500 group-open:opacity-100" />
              <summary className="flex cursor-pointer list-none items-center gap-4 px-4 py-5 sm:px-6 sm:py-6 [&::-webkit-details-marker]:hidden">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.13] to-blue-500/[0.08] text-xs font-bold tracking-wider text-cyan-300 transition-all duration-300 group-hover:border-cyan-300/40 group-hover:shadow-[0_0_18px_rgba(0,195,222,0.12)] group-open:border-cyan-300/40 group-open:bg-cyan-400/15">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium leading-6 text-slate-200 transition-colors duration-300 group-hover:text-white group-open:text-cyan-200 sm:text-base">
                  {faq.question}
                </span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.03] text-slate-400 transition-all duration-300 group-hover:border-cyan-400/30 group-hover:text-cyan-300 group-open:rotate-180 group-open:border-cyan-400/30 group-open:bg-cyan-400/10 group-open:text-cyan-300">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </span>
              </summary>
              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="mx-4 mb-5 ml-[68px] border-l-2 border-cyan-400/25 pl-4 pr-2 sm:mx-6 sm:ml-[76px] sm:pl-5">
                    <p className="pb-1 text-sm leading-7 text-slate-400 sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
        <div className="mt-9 text-center">
          <p className="text-sm text-slate-500">
            Still have questions?
            <span className="ml-1 font-medium text-cyan-300">
              Let&apos;s talk about your project.
            </span>
          </p>
        </div>
      </section>

      {/* READY TO START */}
      <Ctafinal />
    </div>
  );
}

export default Services;