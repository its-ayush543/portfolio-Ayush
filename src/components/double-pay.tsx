"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import { type Payment, newBank, rupees, submit } from "@/lib/payments";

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
      className="grid overflow-hidden rounded-2xl bg-panel lg:grid-cols-2"
    >
      <div className="p-6 sm:p-10">
        <h3
          id="double-pay"
          className="text-2xl font-bold leading-snug sm:text-3xl"
        >
          Someone double-clicks Pay on a {rupees(PAYMENT.paise)} payment
        </h3>
        <p className="mt-3 text-soft">
          The bank should charge them once. Compare the app with that rule and
          without it.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <button
            type="button"
            className="choice min-h-12"
            aria-pressed={!broken}
            onClick={() => setBroken(false)}
          >
            With the rule
          </button>
          <button
            type="button"
            className="choice min-h-12"
            aria-pressed={broken}
            onClick={() => setBroken(true)}
          >
            Without the rule
          </button>
        </div>
      </div>
      <div
        role="status"
        data-testid="double-pay-result"
        className={`glide flex flex-col justify-center p-6 sm:p-10 ${passed ? "bg-pass-wash" : "bg-fail-wash"}`}
      >
        <p className="display text-4xl sm:text-5xl">
          Charged {passed ? "once" : "twice"}
        </p>
        <p className="mt-3 text-lg tabular-nums">
          Balance goes from {rupees(START)} to {rupees(left)}
        </p>
        <p
          className={`mt-6 flex items-start gap-2.5 text-lg font-semibold leading-snug ${passed ? "text-pass" : "text-fail"}`}
        >
          <Icon aria-hidden className="size-6 shrink-0" strokeWidth={3} />
          {passed ? "My test passes" : "My test fails and catches the bug"}
        </p>
      </div>
    </div>
  );
}
