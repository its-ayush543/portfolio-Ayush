"use client";

import { Card } from "@astryxdesign/core/Card";
import { Link } from "@astryxdesign/core/Link";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { Check, X } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { TESTS } from "@/app/test-code";
import { TestCodeBlock } from "@/components/test-code-block";
import { type Payment, newBank, rupees, submit } from "@/lib/payments";
import { Arrive } from "./arrive";

const PAYMENT: Payment = {
  key: "double-click",
  from: "ACC-1001",
  to: "ACC-1002",
  paise: 150_000,
  method: "EFT",
};

/** Sends the same payment twice through the demo service and reports what happened. */
function doubleClick(broken: boolean) {
  const first = submit(newBank(), PAYMENT, broken);
  const second = submit(first.bank, PAYMENT, broken);
  return {
    charges: second.bank.ledger.length,
    left: second.bank.accounts[0].paise,
    status: second.response.status,
  };
}

const START = newBank().accounts[0].paise;
const { api } = TESTS;
/** The two lines of the test that check the second payment. */
const STATUS_LINE = 92;
const BALANCE_LINE = 93;

export function DoublePay() {
  const [broken, setBroken] = useState(false);
  const { charges, left, status } = doubleClick(broken);
  const passed = charges === 1;
  const Icon = passed ? Check : X;

  return (
    <Card
      role="group"
      aria-labelledby="double-pay"
      padding={0}
      className="demo grid overflow-hidden xl:grid-cols-[22.5rem_minmax(0,1fr)]"
    >
      <div className="p-5 sm:p-8">
        <h3 id="double-pay" className="text-xl font-bold leading-snug">
          Someone double-clicks Pay on a {rupees(PAYMENT.paise)} payment
        </h3>

        <SegmentedControl
          label="Payment rule"
          layout="fill"
          className="mt-5 max-w-[22rem]"
          value={broken ? "without" : "with"}
          onChange={(value) => setBroken(value === "without")}
        >
          <SegmentedControlItem value="with" label="With the rule" />
          <SegmentedControlItem value="without" label="Without the rule" />
        </SegmentedControl>

        <Arrive className="mt-7">
          <div key={String(broken)} aria-hidden className="text-[0.95rem]">
            {["First click", "Second click"].map((label, index) => {
              const stopped = index === 1 && !broken;
              return (
                <div
                  key={label}
                  className="grid grid-cols-[5.75rem_1fr_4.5rem] items-center gap-3"
                  style={{ "--i": index } as CSSProperties}
                >
                  <span className="text-soft">{label}</span>
                  <span className="relative h-11 overflow-x-clip">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-control" />
                    {!broken && (
                      <span className="absolute left-[62%] top-1/2 h-5 w-0.5 -translate-y-1/2 bg-ink" />
                    )}
                    <span
                      className="travel absolute inset-0 flex items-center"
                      style={{
                        transform: stopped
                          ? "translateX(calc(62% - 1.1rem))"
                          : "translateX(calc(100% - 0.75rem))",
                      }}
                    >
                      <span
                        className={`size-3 rounded-full ${index === 0 ? "bg-pass" : stopped ? "bg-ink" : "bg-fail"}`}
                      />
                    </span>
                  </span>
                  <span className="outcome font-medium">
                    {stopped ? "Stopped" : `−${rupees(PAYMENT.paise)}`}
                  </span>
                </div>
              );
            })}
          </div>
        </Arrive>

        <div role="status" data-testid="double-pay-result" className="mt-6">
          <p className="display text-4xl">
            Charged {passed ? "once" : "twice"}
          </p>
          <p className="mt-2 tabular-nums text-soft">
            Balance goes from {rupees(START)} to {rupees(left)}
          </p>
        </div>
      </div>

      <div className="flex min-w-0 flex-col border-t border-line p-5 sm:p-8 xl:border-l xl:border-t-0">
        <h3 className="text-xl font-bold leading-snug">
          The test I wrote for it
        </h3>
        <TestCodeBlock
          test={api}
          className={passed ? "mt-4" : "test-fails mt-4"}
          highlightLines={passed ? [STATUS_LINE, BALANCE_LINE] : [STATUS_LINE]}
        />
        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-5">
          <p
            role="status"
            data-testid="double-pay-verdict"
            className={`flex items-start gap-2 font-semibold ${passed ? "text-pass" : "text-fail"}`}
          >
            <Icon
              aria-hidden
              className="mt-0.5 size-5 shrink-0"
              strokeWidth={2.5}
            />
            {passed
              ? "The test passes"
              : `The test fails on line ${STATUS_LINE}: expected 409, got ${status}`}
          </p>
          <Link href={api.url} hasUnderline>
            See it on GitHub
          </Link>
        </div>
      </div>
    </Card>
  );
}
