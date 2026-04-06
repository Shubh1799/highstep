import { useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from 'react-countup';

/**
 * AnimatedCounter — starts counting when it enters the viewport
 * Props: end, suffix, prefix, decimals, duration, label
 */
export default function AnimatedCounter({ end, suffix = '', prefix = '', decimals = 0, duration = 2.5, label }) {
  const countUpRef = useRef(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const { start } = useCountUp({
    ref: countUpRef,
    start: 0,
    end: end,
    duration: duration,
    decimals: decimals,
    prefix: prefix,
    suffix: suffix,
    startOnMount: false,
  });

  useEffect(() => {
    if (inView && start) {
      start();
    }
  }, [inView, start]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-display font-black gradient-text mb-2">
        <span ref={countUpRef}>{prefix}0{suffix}</span>
      </div>
      {label && <p className="text-white/60 text-sm font-medium">{label}</p>}
    </div>
  );
}
