import { test, expect } from "@playwright/test";
test("Verify Form: ", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  //First name
  const enterName = page.locator("#name");
  await enterName.fill("Arvind");
  await expect(enterName).toHaveValue("Arvind");
  const enteredValue = await enterName.inputValue();
  console.log("First Name : ", enteredValue);

  //Email ID
  const enterEmail = page.getByPlaceholder("Enter Email");
  await enterEmail.fill("akarc78@gmail.com");
  await expect(enterEmail).toHaveValue("akarc78@gmail.com");
  const enteredEmail = await enterEmail.inputValue();
  console.log("Email id:", enteredEmail);

  //Phone
  const enterPhone = page.getByRole("textbox", { name: "phone" });
  await enterPhone.fill("987666");
  await expect(enterPhone).toHaveValue("987666");
  const enteredPhone = await enterPhone.inputValue();
  console.log("EnteredPhone:", enteredPhone);

  //Address
  const enterAddress = page.getByRole("textbox", { name: "address" });
  await enterAddress.fill("Noida");
  await expect(enterAddress).toHaveValue("Noida");
  const enteredAddress = await enterAddress.inputValue();
  console.log("Enter Address : ", enteredAddress);
  //Radio Gender

  const enterGender = page.locator("input[value='male']");
  await enterGender.check();
  await expect(enterGender).toBeChecked();
  const enteredGender = await enterGender.inputValue();
  console.log("Enter Gender", enteredGender);

  //Checkbox

  /*   const enterDays = page.getByLabel("sunday");
    const cnt = await enterDays.count();
    console.log("Count is : ", cnt)
    await enterDays.check();
    await expect(enterDays).toBeChecked();
    const enteredDays=await enterDays.inputValue();
    console.log("Enter Days:", enteredDays); */

  const days = ["Sunday", "Monday", "Tuesday"];
  for (const day of days) {
    await page.getByLabel(day).check();
    console.log("Selected Day:", day);
  }

  //Drop down
  const selectCountry = page.locator("#country");
  await selectCountry.selectOption({ index: 2 }); // recommended ({ value: "uk" });
  await expect(selectCountry).toHaveValue("uk");
  const selectedcountry = await selectCountry.inputValue();
  console.log("selectedcountry:", selectedcountry);

  //multiple color select
  const selectColor = page.locator("#colors");
  await selectColor.selectOption(["Red", "Green", "White"]);
  const selectedColorsOptions = await page.locator("#colors option:checked");
  const selectedcolors = (await selectedColorsOptions.allTextContents()).map(
    (text) => text.trim(),
  );
  console.log("Selected color :", selectedcolors);

  //Multiple select animals
  const selectAnimal = page.locator("#animals");
  await selectAnimal.selectOption(["Cat", "Dog"]);
  const selectedAnimalOptions = page.locator("#animals option:checked");
  const selectedAnimals = (await selectedAnimalOptions.allTextContents()).map(
    (text) => text.trim(),
  );
  console.log("Seleted Animals : ", selectedAnimals);
});
