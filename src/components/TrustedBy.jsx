import React from 'react';
import { marqueeTechnologies } from '../data/trustedBy';

function TechnologyCard({ technology }) {
  return (
    <div className="bytelyx-trustedby__card group flex h-[68px] w-[172px] shrink-0 items-center gap-3 rounded-xl border px-3.5 transition-all duration-300 ease-out hover:-translate-y-1 sm:h-[72px] sm:w-[184px] md:h-[76px] md:w-[196px]">
      <div className="bytelyx-trustedby__icon-box flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-300">
        <img
          src={technology.src}
          alt={`${technology.name} logo`}
          loading="lazy"
          draggable="false"
          className="bytelyx-trustedby__logo h-7 w-7 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
      </div>

      <span className="bytelyx-trustedby__name whitespace-nowrap text-sm font-medium transition-colors duration-300 sm:text-[15px]">
        {technology.name}
      </span>
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section
      className="bytelyx-trustedby relative overflow-hidden py-16 sm:py-20"
      aria-label="Technologies we use"
    >
      <div className="mx-auto mb-9 max-w-7xl px-5 text-center sm:mb-12 sm:px-8">
        <h2 className="bg-gradient-to-b from-foreground-from to-foreground-to bg-clip-text text-2xl font-medium text-transparent md:text-4xl lg:text-5xl xl:text-6xl">
          Technologies{' '}
          <span className="bg-gradient-to-b from-primary-from to-primary-to bg-clip-text text-transparent">
            What We Use
          </span>
        </h2>

        <p className="bytelyx-trustedby__subtitle mx-auto mt-3 max-w-xl text-sm leading-6 font-light md:text-lg lg:text-sm xl:text-base xl:leading-6 sm:text-base">
          Powering our digital solutions with modern, reliable technologies.
        </p>
      </div>

      <div className="bytelyx-trustedby__marquee relative">
        <div className="bytelyx-trustedby__fade bytelyx-trustedby__fade--left pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24" />
        <div className="bytelyx-trustedby__fade bytelyx-trustedby__fade--right pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24" />

        <div className="bytelyx-trustedby__track flex w-max items-center gap-4 py-4 sm:gap-5">
          {marqueeTechnologies.map((technology, index) => (
            <TechnologyCard
              key={`${technology.name}-${index}`}
              technology={technology}
            />
          ))}
        </div>
      </div>
    </section>
  );
}