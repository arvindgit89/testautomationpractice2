import { test, expect } from "@playwright/test";

test("Select Future Date", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

// Jquery Datepicker

    const targetMonth = "July";
    const targetYear = "2026";
    const targetDay = "25";

    await page.locator("#datepicker").click();
    while (true) {

        const monthYear = await page.locator(".ui-datepicker-title").textContent();
        if (monthYear?.includes(targetMonth) && monthYear?.includes(targetYear)) {
            break;
        }
        await page.locator(".ui-datepicker-next").click();
    }
    await page.locator(".ui-datepicker-calendar").getByText(targetDay, { exact: true }).click();
    const selectedDate = await page.locator("#datepicker").inputValue();
    console.log("Selected Date:", selectedDate);
});

//Bootstrap datepicker
