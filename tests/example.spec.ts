import { test, expect } from '@playwright/test';
test("Verify form", async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");
//Text box
const nameInput = page.locator("#name");
await nameInput.fill("Arvind Sharma");
await expect(nameInput).toHaveValue("Arvind Sharma");
const nameinputvalue = await nameInput.inputValue();
console.log("First name is :", nameinputvalue);
//Radio button
const gendeRadio = page.locator("input[value='male']");
await gendeRadio.check();
await expect(gendeRadio).toBeChecked();
const genderValue = await gendeRadio.inputValue();
console.log("Gender value is :", genderValue);
//Check box 
const checkBox = page.getByLabel("sunday");
await checkBox.check();
await expect(checkBox).toBeChecked();
const checkBoxValue = await checkBox.inputValue();
console.log("Check box value is :", checkBoxValue); 
//Drop down
const dropDown = page.locator("#continents");
await dropDown.selectOption("Europe");
const selectedOption = await dropDown.inputValue();
console.log("Selected option is :", selectedOption);
//submit button
const submitButton = page.locator("#submit");
await submitButton.click();
//Alert handling
page.on("dialog", async(dialog)=>{
    console.log("Alert message is :", dialog.message());
    await dialog.accept();

})})