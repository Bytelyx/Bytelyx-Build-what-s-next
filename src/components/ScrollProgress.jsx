import React, { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollPercentage(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bytelyx-scroll-progress fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none">
      <div className="bytelyx-scroll-progress__bar h-full origin-left" style={{ '--scroll-progress': `${scrollPercentage}%` }}/>
    </div>
  );
}