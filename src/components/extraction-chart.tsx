"use client";

import { Card } from "@astryxdesign/core/Card";
import { Collapsible } from "@astryxdesign/core/Collapsible";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { useState } from "react";

/** Fidelity from results/surrogate_experiment_metrics.csv in the ME-Extraction-ModeL repo. */
const QUERIES = [1000, 2000, 3000];
const NOISE = [0, 10, 20] as const;
const DATA = {
  0: { large: [0.91, 0.995, 0.9983], small: [0.785, 0.9975, 0.9966] },
  10: { large: [0.885, 0.9975, 0.9966], small: [0.75, 0.98, 0.9966] },
  20: { large: [0.81, 0.9775, 0.9933], small: [0.735, 0.93, 0.995] },
};
const SERIES = [
  { id: "large", name: "Larger copy", color: "var(--series)", dash: undefined },
  { id: "small", name: "Smaller copy", color: "var(--series-2)", dash: "7 5" },
] as const;

const W = 640;
const H = 340;
const PAD = { left: 52, right: 28, top: 18, bottom: 40 };
const x = (index: number) =>
  PAD.left + 28 + (index * (W - PAD.left - PAD.right - 56)) / 2;
const y = (value: number) =>
  PAD.top + ((1 - value) / 0.3) * (H - PAD.top - PAD.bottom);
const percent = (value: number) => `${(value * 100).toFixed(1)}%`;
const count = (value: number) => value.toLocaleString("en-GB");

const ROWS = QUERIES.flatMap((value, index) =>
  NOISE.map((level) => ({
    id: `${value}-${level}`,
    questions: count(value),
    wrong: `${level}%`,
    large: percent(DATA[level].large[index]),
    small: percent(DATA[level].small[index]),
  }))
);
const COLUMNS = [
  { key: "questions", header: "Questions" },
  { key: "wrong", header: "Wrong answers" },
  { key: "large", header: "Larger copy" },
  { key: "small", header: "Smaller copy" },
] as const;

export function ExtractionChart() {
  const [noise, setNoise] = useState<(typeof NOISE)[number]>(0);
  const [at, setAt] = useState(0);
  const rows = DATA[noise];

  return (
    <Card padding={0} className="min-w-0 p-5 sm:p-8">
      <div className="flex flex-wrap gap-x-10 gap-y-4">
        <div>
          <p aria-hidden className="mb-2 text-[0.95rem] font-medium">
            Questions asked
          </p>
          <SegmentedControl
            label="Questions asked"
            value={String(at)}
            onChange={(value) => setAt(Number(value))}
          >
            {QUERIES.map((value, index) => (
              <SegmentedControlItem
                key={value}
                value={String(index)}
                label={count(value)}
              />
            ))}
          </SegmentedControl>
        </div>
        <div>
          <p aria-hidden className="mb-2 text-[0.95rem] font-medium">
            Wrong answers mixed in
          </p>
          <SegmentedControl
            label="Wrong answers mixed in"
            value={String(noise)}
            onChange={(value) => setNoise(Number(value) as typeof noise)}
          >
            {NOISE.map((value) => (
              <SegmentedControlItem
                key={value}
                value={String(value)}
                label={`${value}%`}
              />
            ))}
          </SegmentedControl>
        </div>
      </div>

      <div aria-live="polite" className="mt-7 flex flex-wrap gap-x-10 gap-y-3">
        {SERIES.map((series) => (
          <p key={series.id} className="leading-tight">
            <span className="display block text-4xl tabular-nums sm:text-5xl">
              {percent(rows[series.id][at])}
            </span>
            <span className="mt-1.5 flex items-center gap-2 text-[0.95rem] text-soft">
              <svg aria-hidden width="26" height="4">
                <line
                  x1="0"
                  x2="26"
                  y1="2"
                  y2="2"
                  stroke={series.color}
                  strokeWidth="3"
                  strokeDasharray={series.dash}
                />
              </svg>
              {series.name}
            </span>
          </p>
        ))}
      </div>

      <p className="mt-6 text-[0.95rem] text-soft">
        How often the copy gives the same answer as the original
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Agreement at ${noise}% wrong answers. The larger copy goes from ${percent(rows.large[0])} at 1,000 questions to ${percent(rows.large[2])} at 3,000. The smaller copy goes from ${percent(rows.small[0])} to ${percent(rows.small[2])}.`}
        className="mt-2 w-full overflow-visible"
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          const px = ((event.clientX - box.left) / box.width) * W;
          const step = x(1) - x(0);
          setAt(Math.max(0, Math.min(2, Math.round((px - x(0)) / step))));
        }}
      >
        {[1, 0.9, 0.8, 0.7].map((tick) => (
          <g key={tick}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke="var(--color-border)"
            />
            <text
              x={PAD.left - 10}
              y={y(tick) + 5}
              textAnchor="end"
              className="fill-soft text-[19px] tabular-nums sm:text-[15px]"
            >
              {tick * 100}%
            </text>
          </g>
        ))}
        {QUERIES.map((value, index) => (
          <text
            key={value}
            x={x(index)}
            y={H - 8}
            textAnchor="middle"
            className={`text-[19px] tabular-nums sm:text-[15px] ${at === index ? "fill-ink font-bold" : "fill-soft"}`}
          >
            {count(value)}
          </text>
        ))}
        <line
          className="glide"
          x1={x(at)}
          x2={x(at)}
          y1={PAD.top}
          y2={H - PAD.bottom}
          stroke="var(--color-border-control)"
        />
        {SERIES.map((series) => (
          <g key={series.id}>
            <path
              className="glide"
              d={`M${rows[series.id].map((value, index) => `${x(index)} ${y(value)}`).join("L")}`}
              style={
                {
                  d: `path("M${rows[series.id].map((value, index) => `${x(index)} ${y(value)}`).join("L")}")`,
                } as React.CSSProperties
              }
              fill="none"
              stroke={series.color}
              strokeWidth="3"
              strokeDasharray={series.dash}
              strokeLinejoin="round"
            />
            {rows[series.id].map((value, index) => (
              <circle
                key={index}
                className="glide"
                cx={x(index)}
                cy={y(value)}
                r={at === index ? 8 : 5}
                fill={series.color}
                stroke="var(--color-background-card)"
                strokeWidth="2"
              />
            ))}
          </g>
        ))}
      </svg>

      <Collapsible
        className="mt-5"
        defaultIsOpen={false}
        trigger={<span className="font-semibold">All the numbers</span>}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[26rem] text-left tabular-nums">
            <thead className="text-[0.95rem] text-soft">
              <tr>
                {COLUMNS.map((column) => (
                  <th key={column.key} className="py-1.5 font-medium">
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.id} className="border-t border-line">
                  {COLUMNS.map((column) => (
                    <td key={column.key} className="py-1.5">
                      {row[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Collapsible>
    </Card>
  );
}
