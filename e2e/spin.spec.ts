import { createHmac, randomUUID } from "node:crypto";
import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import { neon } from "@neondatabase/serverless";
import { expect, test, type Page } from "@playwright/test";

setDefaultAutoSelectFamilyAttemptTimeout(3000);

// A new address for every run, so earlier runs can't block this one.
const inbox = `e2e-${randomUUID()}`;
const email = `${inbox}@example.com`;
const alias = `${inbox}+again@example.com`;

async function openForm(page: Page) {
  await page.goto("/");
  await page.getByRole("button", { name: "Play now" }).click();
  await expect(page.getByRole("heading", { name: "Two quick details" })).toBeVisible();
}

async function enter(page: Page, address: string) {
  await page.getByLabel("First name").fill("Tess");
  await page.getByLabel("Email").fill(address);
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Continue to the wheel" }).click();
}

// Entries are the campaign's success number, so the test removes what it made.
// The alias is only saved if the "one inbox, one spin" rule breaks, and then it must go too.
test.afterAll(async () => {
  const { DATABASE_URL, EMAIL_HASH_SECRET } = process.env;
  if (!DATABASE_URL || !EMAIL_HASH_SECRET) {
    throw new Error("DATABASE_URL and EMAIL_HASH_SECRET must be in .env.local, or the test entry can't be deleted.");
  }
  const hashes = [email, alias].map((e) => createHmac("sha256", EMAIL_HASH_SECRET).update(e).digest("hex"));
  await neon(DATABASE_URL)`delete from entries where email_hash = any(${hashes})`;
});

test("an empty form explains what is missing", async ({ page }) => {
  await openForm(page);
  await page.getByRole("button", { name: "Continue to the wheel" }).click();

  await expect(page.getByText("Please tell us your first name.")).toBeVisible();
  await expect(page.getByText("Please enter your email.")).toBeVisible();
  await expect(page.getByText("Please tick the box to play.")).toBeVisible();
  await expect(page.getByLabel("First name")).toBeFocused();
});

test("a visitor can spin once a day, and only once", async ({ page }) => {
  await openForm(page);
  await enter(page, email);

  await page.getByRole("button", { name: "Spin the wheel" }).click();
  await expect(page.getByRole("heading", { name: /^(Congratulations|Not this time), Tess/ })).toBeVisible();
  await expect(page.getByText("Next free spin in")).toBeVisible();

  // The same inbox in disguise: capitals and a "+tag" must not give a second spin.
  await openForm(page);
  await enter(page, alias.toUpperCase());
  await expect(page.getByRole("heading", { name: "You've had today's spin, Tess" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Spin the wheel" })).toHaveCount(0);
});
