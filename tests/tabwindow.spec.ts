import { test, expect } from "@playwright/test";

test("Verify New Tab", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  // New tab ka wait
  const newTabPromise = page.waitForEvent("popup");
  // Button click
  await page.locator("text=New Tab").click();
  // New tab capture
  const newTab = await newTabPromise;
  // New tab load hone ka wait
  await newTab.waitForLoadState();
  console.log("Title :", await newTab.title());
  console.log("URL :", newTab.url());
  await expect(newTab).toHaveURL("https://www.pavantestingtools.com/");
});

test("Verify window", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // New tab ka wait
  const newTabPromise = page.waitForEvent("popup");

  // Button click
  await page.locator("text=New Tab").click();

  // New tab capture
  const newTab = await newTabPromise;

  // New tab load hone ka wait
  await newTab.waitForLoadState();

  console.log("Title :", await newTab.title());
  console.log("URL :", newTab.url());
  await expect(newTab).toHaveURL("https://www.pavantestingtools.com/");
});
