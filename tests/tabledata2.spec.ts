import { test, expect, Locator } from "@playwright/test";
test("Verify Table Data", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    //To verify table is visible
    const table = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    //Count number of rows
    const rows = page.locator("table[name='BookTable'] tbody tr");
    const rowcount = await rows.count();
    console.log("Row Count : ", rowcount)

    //Count number of header/column
    const headerCol = page.locator("table[name='BookTable'] tbody tr th");
    const colcount = await headerCol.count();
    console.log("Number of column:", colcount);

    //Read all data from 2 row
    const secondrowdata: Locator = rows.nth(2).locator("td");
    const secondrowtext: string[] = await secondrowdata.allInnerTexts();
    console.log("Second row data: ", secondrowtext)


})
