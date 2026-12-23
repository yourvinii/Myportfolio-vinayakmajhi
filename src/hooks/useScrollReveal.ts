import { useEffect } from 'react';

export const useScrollReveal = (dependency?: unknown) => {
  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      // Desktop panels are pinned in place rather than scrolling up through the viewport,
      // so a negative bottom rootMargin would keep lower elements permanently hidden.
      rootMargin: window.matchMedia('(min-width: 769px)').matches ? '0px' : '0px 0px -25% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [dependency]);
};
