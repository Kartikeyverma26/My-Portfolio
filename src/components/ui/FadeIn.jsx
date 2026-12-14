import React, { useEffect, useRef, useState } from 'react';

const shouldAnimateFirstVisit = (() => {
  try {
    if (window.localStorage.getItem('portfolio-intro-seen')) return false;
    window.localStorage.setItem('portfolio-intro-seen', 'true');
    return true;
  } catch {
    return true;
  }
})();

export { shouldAnimateFirstVisit };

export default function FadeIn({ children, className = '' }) {
  const [isVisible, setVisible] = useState(!shouldAnimateFirstVisit);
  const domRef = useRef();

  useEffect(() => {
    if (!shouldAnimateFirstVisit) return undefined;

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -5% 0px' });

    const current = domRef.current;
    if (current) observer.observe(current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fade-in-section ${shouldAnimateFirstVisit ? 'first-visit-motion' : ''} ${isVisible ? 'is-visible' : ''} ${className}`}
      ref={domRef}
    >
      {children}
    </div>
  );
}
