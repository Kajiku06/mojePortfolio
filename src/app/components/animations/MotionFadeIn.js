'use client';

import { useEffect, useRef } from 'react';

export default function MotionFadeIn({ children, delay = 0 }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const element = elementRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

      if (isVisible) {
        setTimeout(() => {
          element.classList.add('opacity-100', 'translate-y-0');
          element.classList.remove('opacity-0', 'translate-y-10');
        }, delay);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [delay]);

  return (
    <div
      ref={elementRef}
      className="opacity-0 translate-y-10 transition-all duration-700"
    >
      {children}
    </div>
  );
}
