import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo-01.png';

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Services', path: '/services' },
    { label: 'Process', path: '/process' },
    { label: 'Projects', path: '/projects' },
    { label: 'Contact us', path: '/contact' },
  ];

  const isCurrent = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className=" bytelyx-header relative z-[100] isolate flex w-full min-w-0 items-center justify-between gap-4 rounded-full border px-4 py-3 sm:px-6 lg:px-8 ">
      {/* Brand */}
      <Link to="/" aria-label="ByteLyx Home" onClick={() => setMobileMenuOpen(false)} className="bytelyx-header__brand group flex shrink-0 items-center gap-3">
        {/* Circular Logo */}
        <span className="bytelyx-header__logo-ring relative flex shrink-0 items-center justify-center overflow-hidden rounded-full border bg-transparent transition-all duration-300 group-hover:scale-105">
          <span aria-hidden="true" className="bytelyx-header__logo-glow pointer-events-none absolute -right-1 -top-1 rounded-full blur-md transition-colors duration-300"/>
          <img src={logo} alt="ByteLyx" draggable="false" className="bytelyx-header__logo relative z-10 block shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"/>
        </span>

        {/* Brand Name */}
        <span className="bytelyx-header__brand-name whitespace-nowrap text-2xl font-extrabold tracking-wide transition-colors duration-300 sm:text-3xl">
          Bytelyx
        </span>
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden min-w-0 flex-1 justify-end lg:flex" aria-label="Main navigation">
        <ul className="flex items-center gap-4 xl:gap-8">
          {navLinks.map(({ label, path }) => {
            const active = isCurrent(path);
            const isContactActive = active && path === '/contact';

            return (
              <li key={path} className="shrink-0">
                <Link
                  to={path}
                  aria-current={active ? 'page' : undefined}
                  className={` bytelyx-header__nav-link relative block whitespace-nowrap py-2 text-sm font-medium transition-colors duration-300 xl:text-base
                    ${
                      isContactActive
                        ? 'bytelyx-header__nav-link--contact-active bg-clip-text'
                        : active
                          ? 'bytelyx-header__nav-link--active'
                          : ''
                    }
                  `}>
                  {label}
                  <span className={` bytelyx-header__nav-indicator absolute bottom-0 left-0 h-0.5 rounded-full transition-all duration-300 ${active && !isContactActive ? 'w-full' : 'w-0'}`}/>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile Toggle */}
      <button type="button" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen} aria-controls="bytelyx-mobile-navigation" onClick={() => setMobileMenuOpen((open) => !open)} className="bytelyx-header__burger flex size-10 shrink-0 flex-col items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 lg:hidden">
        <span className={`bytelyx-header__burger-line bytelyx-header__burger-line--top block rounded-full transition-transform duration-300 ${mobileMenuOpen ? 'is-open' : ''}`} />
        <span className={`bytelyx-header__burger-line bytelyx-header__burger-line--mid block rounded-full transition-opacity duration-200 ${mobileMenuOpen ? 'is-open' : ''}`}/>
        <span className={`bytelyx-header__burger-line bytelyx-header__burger-line--bot block rounded-full transition-transform duration-300 ${mobileMenuOpen ? 'is-open' : ''} `}/>
      </button>

      {/* Mobile Dropdown - Slides from Right */}
      <nav id="bytelyx-mobile-navigation" aria-label="Mobile navigation" aria-hidden={!mobileMenuOpen} inert={!mobileMenuOpen} className={`bytelyx-header__mobile-menu absolute right-0 top-full z-[110] mt-3 flex w-[85%] max-w-[320px] flex-col gap-1.5 rounded-2xl border p-3 transition-[transform,opacity,visibility] duration-300 ease-in-out lg:hidden
          ${
            mobileMenuOpen
              ? 'visible translate-x-0 opacity-100'
              : 'invisible translate-x-8 opacity-0 pointer-events-none'
          }
        `}>
        {navLinks.map(({ label, path }) => {
          const active = isCurrent(path);
          const isContactActive = active && path === '/contact';

          return (
            <Link key={path} to={path} aria-current={active ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)} className={` bytelyx-header__mobile-link rounded-xl border px-4 py-3 text-base font-medium transition-colors
                ${
                  isContactActive
                    ? 'bytelyx-header__mobile-link--contact-active'
                    : active
                      ? 'bytelyx-header__mobile-link--active'
                      : ''
                }
              `}>
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Subtle Border */}
      <span aria-hidden="true" className="bytelyx-header__inner-border pointer-events-none absolute inset-0 rounded-full border"/>
    </header>
  );
}

export default Header;