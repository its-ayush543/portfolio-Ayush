"use client";

import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@astryxdesign/core/SegmentedControl";
import { Switch } from "@astryxdesign/core/Switch";
import { TextInput } from "@astryxdesign/core/TextInput";
import {
  ToggleButton,
  ToggleButtonGroup,
} from "@astryxdesign/core/ToggleButton";
import { Check as Tick, X } from "lucide-react";
import { type CSSProperties, type FormEvent, useRef, useState } from "react";
import {
  type Bank,
  type Check,
  type Method,
  type Payment,
  type Response,
  newBank,
  rupees,
  runChecks,
  submit,
  toPaise,
} from "@/lib/payments";

interface Draft {
  from: string;
  to: string;
  amount: string;
  method: Method;
}

const valid: Draft = {
  from: "ACC-1001",
  to: "ACC-1002",
  amount: "1500",
  method: "EFT",
};

const TRIES: { id: string; label: string; draft: Draft; twice?: boolean }[] = [
  {
    id: "overspend",
    label: "Overspend",
    draft: { ...valid, from: "ACC-1002", to: "ACC-1003", amount: "25000" },
  },
  {
    id: "negative",
    label: "Negative amount",
    draft: { ...valid, amount: "-500" },
  },
  { id: "twice", label: "Pay twice", draft: valid, twice: true },
  { id: "self", label: "Pay yourself", draft: { ...valid, to: "ACC-1001" } },
  {
    id: "limit",
    label: "Over the limit",
    draft: { ...valid, amount: "250000" },
  },
  { id: "valid", label: "Valid payment", draft: valid },
];

interface Result {
  bank: Bank;
  response: Response;
  checks: Check[];
}

function send(bank: Bank, draft: Draft, key: string, broken: boolean): Result {
  const payment: Payment = { ...draft, key, paise: toPaise(draft.amount) };
  const next = submit(bank, payment, broken);
  return {
    ...next,
    checks: runChecks(bank, next.bank, payment, next.response),
  };
}

function attempt(id: string, broken: boolean): Result {
  const { draft, twice } = TRIES.find((item) => item.id === id)!;
  const first = send(newBank(), draft, "demo", broken);
  return twice ? send(first.bank, draft, "demo", broken) : first;
}

/** A native select: it opens in the right place in every browser. */
const field =
  "mt-1 h-12 w-full rounded-lg border border-control bg-panel px-3 text-base text-ink";

export function PaymentDemo() {
  const [active, setActive] = useState<string | null>("overspend");
  const [draft, setDraft] = useState<Draft>(TRIES[0].draft);
  const [broken, setBroken] = useState(false);
  const [result, setResult] = useState<Result>(() =>
    attempt("overspend", false)
  );
  const [runs, setRuns] = useState(0);
  // A second click straight after the first repeats the same request, as a double-click would.
  const request = useRef({ key: "", at: 0 });

  const show = (next: Result) => {
    setResult(next);
    setRuns((count) => count + 1);
  };

  const tryIt = (id: string) => {
    setActive(id);
    setDraft(TRIES.find((item) => item.id === id)!.draft);
    request.current = { key: "", at: 0 };
    show(attempt(id, broken));
  };

  const edit = (change: Partial<Draft>) => {
    setDraft({ ...draft, ...change });
    setActive(null);
    request.current = { key: "", at: 0 };
  };

  const pay = (event: FormEvent) => {
    event.preventDefault();
    const now = Date.now();
    const repeat = request.current.key && now - request.current.at < 1000;
    const key = repeat ? request.current.key : `pay-${now}`;
    request.current = { key, at: now };
    setActive(null);
    show(send(result.bank, draft, key, broken));
  };

  const toggle = (next: boolean) => {
    setBroken(next);
    request.current = { key: "", at: 0 };
    show(active ? attempt(active, next) : send(newBank(), draft, "demo", next));
  };

  const failed = result.checks.filter((check) => !check.passed).length;
  const refused = result.response.status !== 201;
  const headline = refused
    ? `Refused: ${result.response.detail}`
    : failed
      ? "Accepted, and that’s a bug"
      : "Payment completed";
  const tally = failed
    ? `${failed} of ${result.checks.length} checks failed`
    : `All ${result.checks.length} checks passed`;

  return (
    <Card
      role="region"
      aria-label="Payment form demo"
      padding={0}
      className="min-w-0 overflow-hidden"
    >
      <div className="p-5 sm:p-7">
        <ToggleButtonGroup
          label="Ways to break it"
          className="flex-wrap gap-2"
          value={active}
          onChange={(id) => tryIt(id ?? active!)}
        >
          {TRIES.map((item) => (
            <ToggleButton key={item.id} value={item.id} label={item.label} />
          ))}
        </ToggleButtonGroup>

        <form
          onSubmit={pay}
          noValidate
          className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-6"
        >
          {(["from", "to"] as const).map((side) => (
            <label
              key={side}
              className="col-span-2 text-sm font-medium sm:col-span-3"
            >
              {side === "from" ? "From" : "To"}
              <select
                className={field}
                value={draft[side]}
                onChange={(event) => edit({ [side]: event.target.value })}
              >
                {result.bank.accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.holder}, {rupees(account.paise)}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <TextInput
            label="Amount in rupees"
            containerClassName="col-span-2 sm:col-span-3"
            size="lg"
            width="100%"
            autoComplete="off"
            value={draft.amount}
            onChange={(amount) => edit({ amount })}
          />
          <div className="col-span-2 sm:col-span-3">
            <p aria-hidden className="mb-1 text-sm font-medium">
              Method
            </p>
            <SegmentedControl
              label="Method"
              size="lg"
              layout="fill"
              value={draft.method}
              onChange={(method) => edit({ method: method as Method })}
            >
              <SegmentedControlItem value="EFT" label="EFT" />
              <SegmentedControlItem value="RTGS" label="RTGS" />
              <SegmentedControlItem value="BILL" label="Bill" />
            </SegmentedControl>
          </div>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            width="100%"
            label="Pay"
            className="col-span-2 sm:col-span-6"
          />
        </form>
      </div>

      <div
        data-testid="result"
        className={`glide px-5 py-5 sm:px-7 lg:min-h-[15.5rem] ${failed ? "bg-fail-wash" : "bg-pass-wash"}`}
      >
        <div
          role="status"
          className="flex flex-wrap items-baseline justify-between gap-x-6"
        >
          <p className="text-xl font-bold">{headline}</p>
          <p className={`font-semibold ${failed ? "text-fail" : "text-pass"}`}>
            {tally}
          </p>
        </div>
        <ul key={runs} className="mt-3 space-y-2">
          {result.checks.map((check, index) => (
            <li
              key={check.label}
              title={check.test}
              className={`flex items-start gap-2.5 leading-snug ${runs ? "land" : ""}`}
              style={{ "--i": index } as CSSProperties}
            >
              {check.passed ? (
                <Tick
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-pass"
                  strokeWidth={3}
                />
              ) : (
                <X
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-fail"
                  strokeWidth={3}
                />
              )}
              <span>
                <span className="sr-only">
                  {check.passed ? "Passed: " : "Failed: "}
                </span>
                {check.label}
                {!check.passed && (
                  <span className="block text-[0.95rem] text-fail">
                    Expected {check.expected}, got {check.actual}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="px-5 py-5 sm:px-7">
        <Switch
          label="Remove the payment rules"
          description="Watch the tests catch the bugs"
          value={broken}
          onChange={toggle}
        />
      </div>
    </Card>
  );
}
