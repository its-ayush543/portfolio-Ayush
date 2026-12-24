/** Real tests from the payments-qa-framework repo, copied from the commit below. */
const REPO =
  "https://github.com/its-ayush543/payments-qa-framework/blob/9715d3bcd70a4d5ab113bf8952c4b45fcec2bba1";

export interface TestCode {
  layer: string;
  file: string;
  /** Line number in the file on GitHub. */
  start: number;
  code: string;
  url: string;
  why: string;
}

const source = (
  layer: string,
  file: string,
  start: number,
  why: string,
  code: string
): TestCode => ({
  layer,
  file,
  start,
  why,
  code,
  url: `${REPO}/${file}#L${start}-L${start + code.split("\n").length - 1}`,
});

export const TESTS = {
  api: source(
    "API",
    "tests/api/test_payments_api.py",
    86,
    "Sends the same payment twice. The second one has to be refused, and the balance has to stay where it was.",
    `def test_duplicate_idempotency_key_returns_409_and_does_not_debit_twice(client, pay):
    first = pay(amount_paise=1_000, key="same-key")
    assert first.status_code == 201
    balance_after_first = client.get("/accounts/ACC-1001").json()["balance_paise"]

    second = pay(amount_paise=1_000, key="same-key")
    assert second.status_code == 409
    assert client.get("/accounts/ACC-1001").json()["balance_paise"] == balance_after_first`
  ),
  database: source(
    "Database",
    "tests/db/test_data_integrity.py",
    30,
    "Moves money around three accounts, then adds up every balance. No money may appear or disappear.",
    `def test_total_money_is_conserved_across_payments(db, pay):
    before = total_money(db)
    pay("ACC-1001", "ACC-1002", 100_000)
    pay("ACC-1002", "ACC-1003", 40_000)
    pay("ACC-1003", "ACC-1001", 10_000)
    assert total_money(db) == before`
  ),
  browser: source(
    "Browser",
    "tests/ui/test_payment_form.py",
    12,
    "Fills in the form in a real browser, reads the confirmation, then checks that the money arrived.",
    `def test_successful_payment_shows_confirmation_and_updates_balance(page: Page, fresh_live_db):
    PaymentPage(page).open().pay(to_account="ACC-1002", amount_rupees="1500.50", method="RTGS")

    expect(page.get_by_role("status")).to_have_text(re.compile(r"Payment \\d+ COMPLETED"))
    account = page.request.get("/accounts/ACC-1002").json()
    assert account["balance_paise"] == 1_000_000 + 150_050`
  ),
};
