import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/projects/payments-qa-framework");
  await expect(
    page.locator("[data-ready=true] [data-testid=result]")
  ).toBeAttached();
});

const refusals = [
  ["Overspend", "insufficient funds"],
  ["Negative amount", "invalid input"],
  ["Pay twice", "duplicate idempotency key"],
  ["Pay yourself", "cannot pay the same account"],
  ["Over the limit", "amount exceeds per-transaction limit"],
] as const;

for (const [attack, reason] of refusals) {
  test(`${attack}: refused, then caught when the rules are removed`, async ({
    page,
  }) => {
    const result = page.getByTestId("result");

    await page.getByRole("button", { name: attack, exact: true }).click();
    await expect(result).toContainText(`Refused: ${reason}`);
    await expect(result).toContainText("checks passed");

    await page.getByText("Remove the payment rules").click();
    await expect(result).toContainText("Accepted, and that’s a bug");
    await expect(result).toContainText("checks failed");
  });
}

test("a valid payment moves the money", async ({ page }) => {
  await page.getByRole("button", { name: "Valid payment" }).click();
  await expect(page.getByTestId("result")).toContainText("Payment completed");
  await expect(page.getByRole("combobox", { name: /^From/ })).toContainText(
    "Asha Verma, ₹48,500"
  );
  await expect(page.getByRole("combobox", { name: /^To/ })).toContainText(
    "Rohan Gupta, ₹11,500"
  );
});

test("double-clicking Pay only charges once", async ({ page }) => {
  await page.getByRole("combobox", { name: /^From/ }).selectOption("ACC-1001");
  await page.getByLabel("Amount in rupees").fill("100.50");
  await page.getByRole("button", { name: "Pay", exact: true }).dblclick();
  await expect(page.getByTestId("result")).toContainText(
    "Refused: duplicate idempotency key"
  );
  await expect(page.getByRole("combobox", { name: /^From/ })).toContainText(
    "Asha Verma, ₹49,899.50"
  );
});

for (const amount of ["", "abc", "1.999", "1e3"]) {
  test(`unreadable amount "${amount}" is refused`, async ({ page }) => {
    await page.getByLabel("Amount in rupees").fill(amount);
    await page.getByRole("button", { name: "Pay", exact: true }).click();
    await expect(page.getByTestId("result")).toContainText(
      "Refused: invalid input"
    );
  });
}

test("works with the keyboard alone", async ({ page }) => {
  await page.getByRole("button", { name: "Pay yourself" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("result")).toContainText(
    "cannot pay the same account"
  );
  await page.getByRole("switch").focus();
  await page.keyboard.press("Space");
  await expect(page.getByTestId("result")).toContainText("checks failed");
  await page.keyboard.press("Space");
  await expect(page.getByTestId("result")).toContainText("checks passed");
});
