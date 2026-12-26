import { test } from "@playwright/test";
test("Simple alert", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  page.on("dialog", async (dialog) => {
    console.log("Alert messgae :", dialog.message());
    await dialog.accept();
  });
  await page.locator("#alertBtn").click();
});

/* test("Confirmation alert", async ({ page }) => {

   await page.goto("https://testautomationpractice.blogspot.com/");
  page.on("dialog", async (dialog) => {
    console.log("Confirmation alert message :", dialog.message());
    await dialog.dismiss();
  });
  await page.locator("#confirmBtn").click();
});

test("Prompt alert", async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
  page.on("dialog", async (dialog)=>{
    await dialog.accept("welcome arvind ");
  })
  await page.locator("#promptBtn").click();
})
 */