"use client";

import { Card } from "@astryxdesign/core/Card";
import { Link } from "@astryxdesign/core/Link";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { useState } from "react";
import { TESTS } from "@/app/test-code";
import { TestCodeBlock } from "@/components/test-code-block";

type Layer = keyof typeof TESTS;

/** One real test from each part of the suite. */
export function TestSamples() {
  const [layer, setLayer] = useState<Layer>("api");
  const test = TESTS[layer];

  return (
    <Card padding={0} className="min-w-0 p-5 sm:p-8">
      <SegmentedControl
        label="Part of the test suite"
        value={layer}
        onChange={(value) => setLayer(value as Layer)}
      >
        {Object.entries(TESTS).map(([key, item]) => (
          <SegmentedControlItem key={key} value={key} label={item.layer} />
        ))}
      </SegmentedControl>
      <p aria-live="polite" className="mt-5 max-w-[38rem]">
        {test.why}
      </p>
      <TestCodeBlock test={test} className="mt-5 min-h-[13rem]" />
      <p className="mt-4">
        <Link href={test.url} hasUnderline>
          See {test.file.split("/").pop()} on GitHub
        </Link>
      </p>
    </Card>
  );
}
