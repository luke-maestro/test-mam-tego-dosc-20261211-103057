// Pierwszy test strony: oba kroki scenariusza z PRD na zaakceptowanej stronie (public/index.html),
// w obu rozdzielczościach z playwright.config.mjs.
import { test, expect } from "@playwright/test";
import { fileURLToPath, pathToFileURL } from "node:url";

const adres = pathToFileURL(fileURLToPath(new URL("../public/index.html", import.meta.url))).href;

async function bezPrzewijaniaWPoziomie(page) {
  const szerokosci = await page.evaluate(() => ({
    strona: document.documentElement.scrollWidth,
    okno: document.documentElement.clientWidth,
  }));
  expect(szerokosci.strona).toBeLessThanOrEqual(szerokosci.okno);
}

test("krok 1: bieg 5,2 km w 28:36 pokazuje tempo 5:30 min/km", async ({ page }) => {
  await page.goto(adres);
  await page.locator("#data").fill("2026-12-11");
  await page.locator("#dystans").fill("5,2");
  await page.locator("#czas").fill("28:36");
  await expect(page.getByRole("button", { name: "Zapisz bieg" })).toBeVisible();
  await page.getByRole("button", { name: "Zapisz bieg" }).click();

  const wpis = page.locator("#lista li").filter({ hasText: "5,2 km" });
  await expect(wpis).toBeVisible();
  await expect(wpis).toContainText("5:30");
  await expect(wpis).toContainText("min/km");
  await bezPrzewijaniaWPoziomie(page);
});

test("krok 2: trzy biegi z jednego tygodnia dają sumę 23,5 km", async ({ page }) => {
  await page.goto(adres);
  // Strona pokazuje na start dwa przykładowe biegi tego tygodnia (8 km i 10,3 km); trzeci wpisuje test.
  await page.locator("#data").fill("2026-12-11");
  await page.locator("#dystans").fill("5,2");
  await page.locator("#czas").fill("28:36");
  await page.getByRole("button", { name: "Zapisz bieg" }).click();

  await expect(page.locator("#lista li")).toHaveCount(3);
  await expect(page.locator("#suma")).toHaveText("23,5");
  await expect(page.locator("#liczba")).toHaveText("biegów: 3");
  await bezPrzewijaniaWPoziomie(page);
});

test("zły czas nie zapisuje biegu i mówi, co wpisać", async ({ page }) => {
  await page.goto(adres);
  await page.locator("#dystans").fill("5,2");
  await page.locator("#czas").fill("abc");
  await page.getByRole("button", { name: "Zapisz bieg" }).click();
  await expect(page.locator("#blad")).toHaveText("Wpisz czas jako m:ss, np. 28:36.");
  await expect(page.locator("#lista li")).toHaveCount(2);
});
