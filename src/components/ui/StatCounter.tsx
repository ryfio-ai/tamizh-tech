"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface StatCounterProps {
  target: number;
  label: string;
  prefix?: string;
  suffix?: string;
  className?: string;
  customCard?: boolean;
  numberClassName?: string;
  labelClassName?: string;
}

export function StatCounter({
  target,
  label,
  prefix = "",
  suffix = "",
  className = "",
  customCard = false,
  numberClassName = "",
  labelClassName = "",
}: StatCounterProps) {
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimatedRef.current) return;
    if (shouldReduceMotion) {
      setCount(target);
      return;
    }

    hasAnimatedRef.current = true;
    let start = 0;
    const duration = 1500; // ms
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = Math.max(0, currentTime - startTime);
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * target);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target, shouldReduceMotion]);

  if (customCard) {
    return (
      <div ref={ref} className={className}>
        <span 
          className={`text-4xl md:text-5xl font-black text-accent tracking-tight block mb-2 font-mono ${numberClassName}`}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {prefix}{count}{suffix}
        </span>
        <span className={`text-[10px] font-black text-text-muted uppercase tracking-widest leading-snug ${labelClassName}`}>
          {label}
        </span>
      </div>
    );
  }

  return (
    <div 
      ref={ref} 
      className={`bg-[#11141A] border border-[#232833] rounded-xl p-8 text-center transition-all duration-300 hover:border-[#FF4D2D] hover:shadow-[0_12px_32px_rgba(255,77,45,0.08)] flex flex-col justify-center items-center h-full min-h-[140px] ${className}`}
    >
      <span 
        className={`text-4xl md:text-5xl font-black text-[#F5F6F8] tracking-tight block mb-2 font-mono ${numberClassName}`}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {prefix}{count}{suffix}
      </span>
      <span className={`text-[10px] font-black text-[#9AA1AC] uppercase tracking-widest leading-snug ${labelClassName}`}>
        {label}
      </span>
    </div>
  );
}
