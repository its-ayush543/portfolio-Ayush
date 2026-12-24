"use client";

import { useEffect, useRef } from "react";
import { CodeBlock } from "@astryxdesign/core/CodeBlock";
import type { TESTS } from "@/app/test-code";

/** One of my tests, with the line numbers it has on GitHub. */
export function TestCodeBlock({
  test,
  highlightLines,
  className = "",
}: {
  test: (typeof TESTS)[keyof typeof TESTS];
  highlightLines?: number[];
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);

  // Long lines scroll sideways, so the keyboard has to be able to reach them.
  useEffect(() => {
    if (!box.current) return;
    const update = () => {
      for (const part of box.current?.querySelectorAll("*") ?? []) {
        if (!/auto|scroll/.test(getComputedStyle(part).overflowX)) continue;
        if (part.scrollWidth > part.clientWidth) {
          part.setAttribute("tabindex", "0");
          part.setAttribute("role", "group");
          part.setAttribute("aria-label", "Test code");
        } else {
          for (const name of ["tabindex", "role", "aria-label"])
            part.removeAttribute(name);
        }
      }
    };
    const observer = new ResizeObserver(update);
    observer.observe(box.current);
    update();
    return () => observer.disconnect();
  }, [test]);

  return (
    <div ref={box} className={className}>
      <CodeBlock
        code={test.code}
        language="python"
        size="sm"
        width="100%"
        container="section"
        hasLanguageLabel={false}
        hasCopyButton={false}
        hasLineNumbers
        startLineNumber={test.start}
        highlightLines={highlightLines}
      />
    </div>
  );
}
