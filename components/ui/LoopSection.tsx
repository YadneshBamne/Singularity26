'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>: data-loops is "on" while its first screen is visible, "off" otherwise (the CSS pauses the loops). */
export default function LoopSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [loops, setLoops] = useState<'on' | 'off' | undefined>(undefined);
  useEffect(() => {
    const first = ref.current?.querySelector('.op-first');
    if (!first) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setLoops(entry.isIntersecting ? 'on' : 'off'); });
    observer.observe(first);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-loops={loops} />;
}
