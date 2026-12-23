/**
 * Browser version of the demo service in github.com/its-ayush543/payments-qa-framework.
 * Rules, order of checks and error messages follow app/main.py there.
 */
export type Method = "EFT" | "RTGS" | "BILL";

export interface Account {
  id: string;
  holder: string;
  paise: number;
}

export interface Payment {
  key: string;
  from: string;
  to: string;
  paise: number;
  method: Method;
}

export interface Bank {
  accounts: Account[];
  ledger: Payment[];
}

export interface Response {
  status: 201 | 409 | 422;
  detail: string;
}

export interface Check {
  label: string;
  /** Name of the matching test in the Python repo, when there is one. */
  test?: string;
  passed: boolean;
  expected: string;
  actual: string;
}

export const LIMIT_PAISE = 20_000_000;

export const newBank = (): Bank => ({
  accounts: [
    { id: "ACC-1001", holder: "Asha Verma", paise: 5_000_000 },
    { id: "ACC-1002", holder: "Rohan Gupta", paise: 1_000_000 },
    { id: "ACC-1003", holder: "Meera Iyer", paise: 0 },
  ],
  ledger: [],
});

export const rupees = (paise: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
  }).format(paise / 100);

/** "1500.50" to 150050. Returns NaN for anything that isn't a plain amount. */
export function toPaise(text: string): number {
  if (!/^-?\d+(\.\d{1,2})?$/.test(text.trim())) return NaN;
  return Math.round(Number(text) * 100);
}

const balance = (bank: Bank, id: string) =>
  bank.accounts.find((account) => account.id === id)!.paise;

const total = (bank: Bank) =>
  bank.accounts.reduce((sum, account) => sum + account.paise, 0);

/** The rules. Returns null when the payment should go through. */
function reject(bank: Bank, p: Payment): Response | null {
  if (p.paise <= 0) return { status: 422, detail: "invalid input" };
  if (bank.ledger.some((row) => row.key === p.key))
    return { status: 409, detail: "duplicate idempotency key" };
  if (p.from === p.to)
    return { status: 422, detail: "cannot pay the same account" };
  if (p.paise > LIMIT_PAISE)
    return { status: 422, detail: "amount exceeds per-transaction limit" };
  if (balance(bank, p.from) < p.paise)
    return { status: 422, detail: "insufficient funds" };
  return null;
}

/** `broken` ships the service without its rules, so the tests have a bug to catch. */
export function submit(
  bank: Bank,
  p: Payment,
  broken: boolean
): { bank: Bank; response: Response } {
  const unreadable = !Number.isFinite(p.paise);
  const rejection = unreadable
    ? ({ status: 422, detail: "invalid input" } as const)
    : broken
      ? null
      : reject(bank, p);
  if (rejection) return { bank, response: rejection };

  return {
    bank: {
      accounts: bank.accounts.map((account) => ({
        ...account,
        paise:
          account.paise -
          (account.id === p.from ? p.paise : 0) +
          (account.id === p.to ? p.paise : 0),
      })),
      ledger: [...bank.ledger, p],
    },
    response: { status: 201, detail: "payment completed" },
  };
}

const TEST_FOR: Record<string, string> = {
  "duplicate idempotency key":
    "test_duplicate_idempotency_key_returns_409_and_does_not_debit_twice",
  "cannot pay the same account": "test_same_account_transfer_is_rejected",
  "amount exceeds per-transaction limit":
    "test_amount_above_transaction_limit_is_rejected",
  "insufficient funds": "test_insufficient_funds_is_rejected",
  "invalid input": "test_invalid_input_is_rejected_with_422",
};

/** Compare what the service did with what the rules say it should have done. */
export function runChecks(
  before: Bank,
  after: Bank,
  p: Payment,
  response: Response
): Check[] {
  const wanted: Response = !Number.isFinite(p.paise)
    ? { status: 422, detail: "invalid input" }
    : (reject(before, p) ?? { status: 201, detail: "payment completed" });
  const accepted = wanted.status === 201;
  const added = after.ledger.length - before.ledger.length;
  const lowest = Math.min(...after.accounts.map((account) => account.paise));

  const checks: Check[] = [
    {
      label: accepted
        ? "Valid payment is accepted"
        : `Payment is refused: ${wanted.detail}`,
      test: accepted
        ? "test_create_payment_returns_201_and_body"
        : TEST_FOR[wanted.detail],
      passed: response.status === wanted.status,
      expected: String(wanted.status),
      actual: String(response.status),
    },
    {
      label: accepted
        ? "Exactly one ledger row is written"
        : "Refused payment leaves no trace",
      test: accepted
        ? "test_payment_writes_one_ledger_row"
        : "test_rejected_payment_leaves_no_trace",
      passed: added === (accepted ? 1 : 0),
      expected: accepted ? "1 new row" : "0 new rows",
      actual: `${added} new ${added === 1 ? "row" : "rows"}`,
    },
  ];

  if (accepted) {
    const debit = balance(before, p.from) - balance(after, p.from);
    checks.push({
      label: "Sender is debited the right amount",
      test: "test_payment_debits_source_and_credits_target",
      passed: debit === p.paise,
      expected: rupees(p.paise),
      actual: rupees(debit),
    });
  }

  checks.push(
    {
      label: "No money is created or lost",
      test: "test_total_money_is_conserved_across_payments",
      passed: total(before) === total(after),
      expected: rupees(total(before)),
      actual: rupees(total(after)),
    },
    {
      label: "No account goes below zero",
      test: "test_no_account_ever_goes_negative",
      passed: lowest >= 0,
      expected: "₹0 or more",
      actual: `lowest is ${rupees(lowest)}`,
    }
  );
  return checks;
}
