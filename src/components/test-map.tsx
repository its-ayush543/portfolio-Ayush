import { Link } from "@astryxdesign/core/Link";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import type { CSSProperties } from "react";
import type { CiRun } from "@/lib/ci";
import { Arrive } from "./arrive";

/** Counts come from the CI log of the payments-qa-framework repo: 28 tests plus 3 live checks. */
const LAYERS = [
  {
    name: "API",
    count: 16,
    what: "Status codes, bad input, limits, duplicate payments",
  },
  {
    name: "Database",
    count: 8,
    what: "Debits, credits, ledger rows and totals, checked with SQL",
  },
  {
    name: "Browser",
    count: 4,
    what: "The payment form from start to finish, in Playwright",
  },
  {
    name: "Live sites",
    count: 3,
    what: "A daily check that my deployed apps respond",
  },
];

export function RunStatus({ run }: { run: CiRun | null }) {
  if (!run) return null;
  return (
    <p className="mt-8">
      <StatusDot
        variant={run.passed ? "success" : "error"}
        label=""
        aria-hidden
        className="mr-2.5"
      />
      <span className={`font-bold ${run.passed ? "text-pass" : "text-fail"}`}>
        {run.passed ? "Latest run passed" : "Latest run failed"}
      </span>{" "}
      on {run.date}.{" "}
      <Link href={run.url} hasUnderline>
        See the run
      </Link>
    </p>
  );
}

export function TestMap({ run }: { run: CiRun | null }) {
  return (
    <Arrive>
      <dl className="space-y-7">
        {LAYERS.map((layer, row) => (
          <div
            key={layer.name}
            className="grid gap-x-8 gap-y-2 sm:grid-cols-[7rem_1fr] lg:grid-cols-[9rem_1fr_27rem] lg:items-center"
          >
            <dt className="text-xl font-bold">{layer.name}</dt>
            <dd className="text-soft">{layer.what}</dd>
            <dd className="flex items-center gap-3 sm:col-start-2 lg:col-start-3">
              <span aria-hidden className="flex flex-wrap gap-1">
                {Array.from({ length: layer.count }, (_, index) => (
                  <span
                    key={index}
                    className="bar h-6 w-2.5 rounded-sm bg-pass"
                    style={{ "--i": index + row * 3 } as CSSProperties}
                  />
                ))}
              </span>
              <span className="font-semibold tabular-nums">
                {layer.count} tests
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <RunStatus run={run} />
    </Arrive>
  );
}
