import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Ctafinal from '../components/Ctafinal.jsx';
import { projectsData } from '../data/projectsData';
import lawish from '../assets/lawish.png';

gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'private', label: 'Private Projects' },
  { id: 'government', label: 'Government Projects' },
];

// Page open ആകുമ്പോഴും navigate ചെയ്യുമ്പോഴും എപ്പോഴും top-ലേക്ക് കൊണ്ടുപോകുന്ന helper
function forceScrollToTop() {
  if (typeof window === 'undefined') return;

  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }

  if (window.lenis && typeof window.lenis.scrollTo === 'function') {
    window.lenis.scrollTo(0, { immediate: true, force: true });
  }

  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function Projects() {
  const navigate = useNavigate();

  // Hero animation refs
  const heroHeadingRef = useRef(null);
  const heroSubtitleRef = useRef(null);

  // Projects showcase ref
  const showcaseListRef = useRef(null);

  const [activeTab, setActiveTab] = useState('all');

  // Filter projects
  const filteredProjects = projectsData.filter((p) => {
    if (activeTab === 'all') return true;
    return p.type === activeTab;
  });

  const handleOpenProject = (projectName) => {
    forceScrollToTop();
    navigate(`/projects/view/${projectName}`);
  };

  useEffect(() => {
    forceScrollToTop();

    const rafId = requestAnimationFrame(() => {
      forceScrollToTop();
      ScrollTrigger.refresh();
    });

    const timeoutId = setTimeout(() => {
      forceScrollToTop();
      ScrollTrigger.refresh();
    }, 60);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
    };
  }, []);

  // HERO GSAP ANIMATION
  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      if (heroHeadingRef.current) {
        heroTl.fromTo(
          heroHeadingRef.current,
          {
            opacity: 0,
            y: 35,
            scale: 0.98,
          },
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
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
          },
          '-=0.7'
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // PROJECT CARD SCROLLTRIGGER - SAME AS HOME PAGE
  useEffect(() => {
    const container = showcaseListRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let refreshFrame = 0;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) return;

      const projectCards = gsap.utils.toArray('.gsap-project-card');
      if (!projectCards.length) return;

      projectCards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            scale: 0.88,
            opacity: 0.65,
            transformOrigin: 'center center',
          },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 40%',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, container);

    refreshFrame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    const handleResize = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(refreshFrame);
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, [activeTab]);

  return (
    <div className="bytelyx-projects">
      {/* 1. HERO SECTION */}
      <section
        className="relative isolate mx-auto w-full max-w-7xl overflow-hidden px-4 pt-4 text-center md:px-10 lg:px-8 lg:pt-6 xl:px-14 xl:pt-10 2xl:px-24 2.5xl:px-32 3xl:container 3xl:px-48"
        aria-label="Hero"
      >
        <div className="bytelyx-projects__hero-glow pointer-events-none absolute -top-20 left-1/2 z-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-75 blur-[100px] md:w-[900px]" />

        <h1
          ref={heroHeadingRef}
          className="relative z-10 mx-auto w-full text-3xl font-medium leading-tight md:text-5xl lg:mb-2 lg:w-4/5 lg:text-5xl 2xl:text-7xl 3xl:mb-16 2.5xl:mb-12"
        >
          <span className="bytelyx-projects__hero-title block bg-clip-text py-2 text-transparent">
            Solutions That{' '}
            <span className="bytelyx-home__accent-gradient bg-clip-text text-transparent">
              Deliver Results.
            </span>
          </span>
        </h1>

        <div className="group relative isolate space-y-6 py-4 pb-8 md:pb-10 lg:space-y-12 lg:py-8 lg:pb-12 3xl:space-y-16">
          <p
            ref={heroSubtitleRef}
            className="bytelyx-projects__hero-subtitle relative z-10 mx-auto mb-6 max-w-2xl text-xs font-light leading-6 md:text-xl lg:mb-6 lg:text-base 3xl:mb-12"
          >
            From business automation platforms to consumer mobile apps, Bytelyx creates digital experiences that solve real-world challenges. Here’s a look at our work—and the impact it’s had.
          </p>

          <div className="bytelyx-projects__orb-circle pointer-events-none absolute -bottom-36 left-1/2 z-0 size-40 -translate-x-1/2 rounded-full opacity-70 blur-2xl transition-transform duration-1000 group-hover:scale-125 lg:-bottom-40 lg:size-48 lg:blur-3xl xl:-bottom-80 xl:size-80 xl:blur-[100px]" />

          <div className="bytelyx-projects__orb-halo pointer-events-none absolute bottom-0 left-1/2 z-0 h-64 w-3/4 -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,_rgba(48,127,226,0.45)_0%,_rgba(5,195,222,0.25)_35%,_transparent_75%)] opacity-90 blur-[60px]" />

          <div className="bytelyx-projects__hero-line pointer-events-none absolute bottom-0 left-1/2 z-20 h-[2px] w-3/4 -translate-x-1/2" />
        </div>
      </section>

      {/* 3. INNOVATION THROUGH PROJECTS SHOWCASE */}
      <section
        className="3xl:container 2.5xl:px-32 3xl:px-48 mx-auto mt-4 mb-16 w-full max-w-7xl space-y-10 px-4 md:mt-6 md:mb-16 md:px-10 lg:mt-8 lg:px-8 xl:mt-10 xl:px-14 2xl:px-24"
        aria-label="Innovation Through Projects"
      >
        {/* Section Header */}
        <div className="m-auto flex flex-col items-center justify-center gap-2 text-center lg:gap-4 xl:gap-6">
          <div className="bytelyx-projects__eyebrow bottomBorder flex items-center rounded-full border-t px-3 py-1">
            <span className="bytelyx-projects__eyebrow-dot me-2 size-1.5 rounded-full shadow-sm" />
            <span className="bytelyx-home__accent-gradient bg-clip-text py-1 text-[0.6rem] font-semibold text-transparent md:text-xs">
              Our works
            </span>
          </div>

          {/* Project Category Filter */}
          <div
            className="bytelyx-projects__tabs relative m-auto mt-4 flex w-fit rounded-full border p-1.5 backdrop-blur-md"
            role="tablist"
            aria-label="Project categories"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`bytelyx-projects__tab cursor-pointer rounded-full px-6 py-2 text-xs font-medium transition ${
                    isActive ? 'is-active shadow-md' : ''
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky Stacking Project Cards - Exact Home Page Design */}
        <div ref={showcaseListRef} className="relative space-y-0">
          {filteredProjects.length === 0 ? (
            <div className="bytelyx-projects__empty">
              No projects found in this category.
            </div>
          ) : (
            filteredProjects.map((proj, idx) => (
              <div
                key={proj.id}
                role="button"
                tabIndex={0}
                aria-label={`View ${proj.titleEn} case study`}
                onClick={() => handleOpenProject(proj.name)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenProject(proj.name);
                  }
                }}
                className="
                  bytelyx-projects__card
                  gsap-project-card
                  group
                  sticky
                  top-20
                  z-0
                  flex
                  h-[65vh]
                  min-h-[420px]
                  max-h-[650px]
                  w-full
                  cursor-pointer
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-3xl
                  border
                  pe-3
                  shadow-2xl
                  transition-all
                  duration-700
                  sm:h-[70vh]
                  sm:min-h-[480px]
                  md:top-24
                  md:h-[75vh]
                  lg:h-[82vh]
                "
                style={{
                  '--proj-bg': proj.bgColor,
                  '--proj-light': proj.bgLight,
                  zIndex: idx + 1,
                }}
              >
                {/* Radial Center Glow */}
                <div className="bytelyx-projects__card-glow pointer-events-none absolute -z-10 h-full w-full opacity-70 blur-[5rem] transition duration-700 group-hover:opacity-100" />

                {/* Decorative Stickers (Lawish / Sahab) */}
                {proj.id === 'lawish' && (
                  <>
                    <div className="pointer-events-none absolute end-[2rem] top-[3rem] w-16 md:end-[5rem] md:top-[6rem] md:w-32 lg:top-1/3 lg:w-36 xl:end-64 xl:w-52">
                      <img
                        src={lawish}
                        alt="Sahab Decor 2"
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="pointer-events-none absolute start-[2rem] top-[1rem] h-40 w-20 md:top-20 md:w-40 lg:start-44 lg:top-1/3 lg:w-52 xl:start-52 xl:w-64">
                      <img
                        src="/images/projects/sahab/sahab1.svg"
                        alt="Sahab Decor 1"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </>
                )}

                {/* Device Mockup with Project Screenshot */}
                <div className="relative -z-10 -mt-4 w-[17rem] duration-1000 ease-in-out group-hover:scale-[106%] sm:w-[24rem] md:w-[34rem] lg:w-[42rem] xl:w-[48rem] 3xl:w-[56rem]">
                  {proj.device === 'imac' ? (
                    <div className="relative w-full">
                      <img
                        src={
                          Array.isArray(proj.projectImage)
                            ? proj.projectImage[0]
                            : proj.projectImage
                        }
                        alt={proj.titleEn}
                        className="absolute left-[6.5%] top-[6.5%] h-[58%] w-[87%] rounded-t-sm object-cover object-top"
                      />

                      <img
                        src="/images/projects/iMac.svg"
                        alt="iMac Mockup"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="relative w-full">
                      <img
                        src={
                          Array.isArray(proj.projectImage)
                            ? proj.projectImage[0]
                            : proj.projectImage
                        }
                        alt={proj.titleEn}
                        className="absolute left-[2.25rem] top-[0.4rem] h-[78%] w-[78%] rounded-t-md object-cover object-left-top sm:left-[3rem] md:left-[3.8rem] md:top-[0.7rem] lg:left-[4.5rem] lg:rounded-t-lg xl:left-[5.6rem] xl:top-[1rem] 3xl:left-[6.8rem] 3xl:top-[1.2rem]"
                      />

                      <img
                        src="/images/projects/MacbookPro.svg"
                        alt="Macbook Pro Mockup"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Glassmorphic Project Info Bar */}
                <div className="bytelyx-projects__bar absolute bottom-0 left-0 z-20 flex h-14 w-full items-center justify-between border-t px-4 backdrop-blur-[22px] duration-700 ease-in-out md:h-20 md:px-6 lg:h-24 lg:translate-y-24 lg:group-hover:translate-y-0 xl:h-28 xl:px-8">
                  <div className="min-w-0 space-y-1">
                    <span className="bytelyx-projects__title block truncate bg-clip-text text-sm font-semibold text-transparent sm:text-lg md:text-2xl xl:text-3xl">
                      {proj.titleEn}
                    </span>

                    <p className="bytelyx-projects__category text-[0.6rem] font-light sm:text-xs md:text-sm">
                      {proj.categoryEn}
                    </p>
                  </div>

                  <div className="ms-2 flex shrink-0 gap-2">
                    {(proj.badgesEn || []).slice(0, 3).map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="bytelyx-projects__badge hidden rounded-md border px-3 py-1 text-xs font-medium lg:inline-block"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 5. READY TO START */}
      <Ctafinal />
    </div>
  );
}

export default Projects;