"use client";

import {
  type ComponentType,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
} from "react";

/** The last control clicked before its section could respond. */
let early: HTMLElement | null = null;
let hurry = () => {};
const wanted = new Promise<void>((resolve) => {
  hurry = resolve;
});

if (typeof window !== "undefined") {
  // React drops clicks on sections that are still loading, so listen first.
  const waiting = (event: Event) =>
    event.target instanceof Element &&
    event.target.closest('[data-ready="false"]');

  const reach = (event: Event) => {
    if (waiting(event)) hurry();
  };
  addEventListener("pointerover", reach, true);
  addEventListener("focusin", reach, true);
  addEventListener(
    "click",
    (event) => {
      if (!waiting(event)) return;
      const control = (event.target as Element).closest<HTMLElement>(
        "button, label, input[type=checkbox]"
      );
      if (!control) return;
      event.preventDefault();
      event.stopPropagation();
      early = control;
      hurry();
    },
    true
  );
}

/** Resolves once the page has loaded and the browser is idle. */
const settled = () =>
  new Promise<void>((resolve) => {
    if (typeof window === "undefined") return resolve();
    const idle = () =>
      "requestIdleCallback" in window
        ? requestIdleCallback(() => resolve(), { timeout: 1000 })
        : setTimeout(resolve, 100);
    if (document.readyState === "complete") idle();
    else addEventListener("load", idle, { once: true });
  });

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

/**
 * The server sends the finished section, so it shows at once. The code that
 * makes it respond loads after the rest of the page, or as soon as someone
 * reaches for it. A click made before then is kept and played back.
 */
function later(load: () => Promise<ComponentType>) {
  const Section = lazy(async () => {
    await Promise.race([settled(), wanted]);
    return { default: await load() };
  });

  return function Later() {
    const section = useRef<HTMLDivElement>(null);
    const [ready, setReady] = useState(false);
    const [onReady] = useState(() => () => setReady(true));

    useEffect(() => {
      if (!ready || !early || !section.current?.contains(early)) return;
      const control = early;
      early = null;
      control.click();
    }, [ready]);

    return (
      <div ref={section} className="contents" data-ready={ready}>
        <Suspense>
          <Section />
          <Ready onReady={onReady} />
        </Suspense>
      </div>
    );
  };
}

export const DoublePay = later(() =>
  import("./double-pay").then((module) => module.DoublePay)
);
export const ExtractionChart = later(() =>
  import("./extraction-chart").then((module) => module.ExtractionChart)
);
export const PaymentDemo = later(() =>
  import("./payment-demo").then((module) => module.PaymentDemo)
);
export const TestSamples = later(() =>
  import("./test-samples").then((module) => module.TestSamples)
);
