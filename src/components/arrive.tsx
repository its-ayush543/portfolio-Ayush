"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/** Holds the animations inside it until they scroll into view, then plays them once. */
export function Arrive({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"wait" | "go">();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setState(entry.isIntersecting ? "go" : "wait");
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-arrive={state} className={className}>
      {children}
    </div>
  );
}
