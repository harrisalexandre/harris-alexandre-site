import React, { useEffect, useRef } from 'react';

// Entrada suave: começa quase visível e sobe; sem JS ou com movimento reduzido, fica no lugar.
export default function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); }
    }, { threshold: 0.12 });
    el.classList.add('rv');
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={className} style={{ transitionDelay: delay + 'ms' }} {...rest}>{children}</Tag>;
}
