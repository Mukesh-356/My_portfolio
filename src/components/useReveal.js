import { useEffect, useRef } from 'react';

export default function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => e.isIntersecting && e.target.classList.add('on')),
      { threshold: 0.1 }
    );
    ref.current.querySelectorAll('.fx, .hang, .drop').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}
