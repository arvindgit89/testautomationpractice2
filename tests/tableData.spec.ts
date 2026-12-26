import { test } from '@playwright/test';

test("Print table data", async ({ page }) => {

  await page.goto("https://testautomationpractice.blogspot.com/");

  //get all headers of the table
  const headers = await page.locator("table[name='BookTable'] th").allTextContents();
  //get all rows of the table
  const rows = await page.locator("table[name='BookTable'] tbody tr").all();

  //Get third row fourth column data
  const textValue= await page.locator("table[name='BookTable'] tbody tr:nth-child(3) td:nth-child(2)").textContent();
  //Get price of the book whose author is Mukesh(first mukesh)
   const priceOfMukeshBook = await page.locator("table[name='BookTable'] tbody tr:has-text('Mukesh') td:nth-child(4)").first().textContent();
  //Get price of the book whose author is Mukesh(all mukesh)
  const pricesOfMukeshBooks2 = await page.locator("table[name='BookTable'] tbody tr:has-text('Mukesh') td:nth-child(4)").allTextContents();

  const tableData:any[] = []; 

  for (let row of rows) {

    const cells = await row.locator("td").allTextContents();

    const rowObject:any = {};

    for (let i = 0; i < headers.length; i++) {
      rowObject[headers[i]] = cells[i];
    }

    tableData.push(rowObject);
  }
  console.table(tableData);
  console.log("Third row fourth column data: " + textValue);
  console.log("Price of the book whose author is Mukesh: " + priceOfMukeshBook);
  console.log("Price of the book whose author is allMukesh: " + pricesOfMukeshBooks2);
});