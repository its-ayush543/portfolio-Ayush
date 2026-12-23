import { Arrive } from "./arrive";

/** The clean-data runs from the full chart on the project page, at 1,000, 2,000 and 3,000 questions. */
const LINES = [
  {
    values: [0.91, 0.995, 0.9983],
    color: "var(--series)",
    label: "Larger copy",
  },
  {
    values: [0.785, 0.9975, 0.9966],
    color: "var(--series-2)",
    dash: "7 6",
    label: "Smaller copy",
  },
];

const x = (index: number) => 20 + index * 300;
const y = (value: number) => 40 + ((1 - value) / 0.25) * 200;

export function AgreementLines() {
  return (
    <Arrive className="rounded-xl bg-panel p-5 sm:p-8">
      <p className="text-soft">
        How often the copy gives the same answer as the original
      </p>
      <p className="mt-3 flex flex-wrap gap-x-6 text-[0.95rem]">
        {LINES.map((line) => (
          <span key={line.label} className="flex items-center gap-2">
            <svg aria-hidden width="26" height="4">
              <line
                x2="26"
                y1="2"
                y2="2"
                stroke={line.color}
                strokeWidth="3"
                strokeDasharray={line.dash}
              />
            </svg>
            {line.label}
          </span>
        ))}
      </p>
      <svg
        viewBox="0 0 640 300"
        role="img"
        aria-label="After 1,000 questions the larger copy agrees 91% of the time and the smaller copy 78.5%. After 3,000 questions both agree more than 99% of the time."
        className="mt-3 w-full overflow-visible"
      >
        <line x1="20" x2="620" y1={y(0.75)} y2={y(0.75)} stroke="var(--line)" />
        <g className="draw">
          {LINES.map((line) => (
            <g key={line.label}>
              <path
                d={`M${line.values.map((value, index) => `${x(index)} ${y(value)}`).join("L")}`}
                fill="none"
                stroke={line.color}
                strokeWidth="3"
                strokeDasharray={line.dash}
                strokeLinejoin="round"
              />
              {line.values.map((value, index) => (
                <circle
                  key={index}
                  cx={x(index)}
                  cy={y(value)}
                  r="5.5"
                  fill={line.color}
                  stroke="var(--panel)"
                  strokeWidth="2"
                />
              ))}
            </g>
          ))}
        </g>
        <g className="fill-ink text-[24px] font-medium sm:text-[17px]">
          <text x="12" y={y(0.91) - 18}>
            91%
          </text>
          <text x="40" y={y(0.785) + 14}>
            78.5%
          </text>
          <text x="626" y="22" textAnchor="end">
            Both over 99%
          </text>
        </g>
        <g className="fill-soft text-[24px] tabular-nums sm:text-[16px]">
          <text x="10" y="284">
            1,000
          </text>
          <text x="320" y="284" textAnchor="middle">
            2,000
          </text>
          <text x="626" y="284" textAnchor="end">
            3,000 questions
          </text>
        </g>
      </svg>
    </Arrive>
  );
}
