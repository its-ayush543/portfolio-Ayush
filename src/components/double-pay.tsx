"use client";

import { Check, X } from "lucide-react";
import { type CSSProperties, useState } from "react";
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
  const { bank } = submit(first.bank, PAYMENT, broken);
  return { charges: bank.ledger.length, left: bank.accounts[0].paise };
}

const START = newBank().accounts[0].paise;

export function DoublePay() {
  const [broken, setBroken] = useState(false);
  const { charges, left } = doubleClick(broken);
  const passed = charges === 1;
  const Icon = passed ? Check : X;

  return (
    <div
      role="group"
      aria-labelledby="double-pay"
      className="demo rounded-2xl bg-panel p-5 sm:p-8"
    >
      <h3 id="double-pay" className="text-lg font-medium leading-snug">
        Someone double-clicks Pay on a {rupees(PAYMENT.paise)} payment
      </h3>

      <div className="relative mt-5 grid w-full max-w-[21rem] grid-cols-2 rounded-lg bg-line p-1">
        <span
          aria-hidden
          className="slide absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md bg-thumb"
          style={{ transform: broken ? "translateX(100%)" : "none" }}
        />
        {[false, true].map((value) => (
          <button
            key={String(value)}
            type="button"
            className="relative min-h-11 rounded-md px-2 text-[0.95rem] font-medium"
            aria-pressed={broken === value}
            onClick={() => setBroken(value)}
          >
            {value ? "Without the rule" : "With the rule"}
          </button>
        ))}
      </div>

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

      <div
        role="status"
        data-testid="double-pay-result"
        className="mt-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-line pt-6"
      >
        <div>
          <p className="display text-3xl">
            Charged {passed ? "once" : "twice"}
          </p>
          <p className="mt-2 tabular-nums text-soft">
            Balance goes from {rupees(START)} to {rupees(left)}
          </p>
        </div>
        <p
          className={`flex items-center gap-2 font-medium ${passed ? "text-pass" : "text-fail"}`}
        >
          <Icon aria-hidden className="size-5 shrink-0" strokeWidth={2.5} />
          {passed ? "My test passes" : "My test fails and catches the bug"}
        </p>
      </div>
    </div>
  );
}
