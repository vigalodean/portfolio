import { useEffect, useRef, useState } from 'react';

// Adds the "in" state once the element scrolls into view (threshold .15).
// Shows immediately when IntersectionObserver is missing or reduced motion is on.
export default function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { setShown(true); io.unobserve(e.target); }
    }), { threshold: .15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, shown];
}
