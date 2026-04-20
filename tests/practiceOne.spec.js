import { test, expect } from "@playwright/test";
import { executeQuyery } from "../utils/dbkeywords";
import fs from "fs";
import LoginPage from "../pages/loginPage.js";
import ProductPage from "../pages/products.js";
import gvars from "../utils/vars.js";

let lp;
let pp;

test.beforeEach(async ({ page }) => {
  lp = new LoginPage(page);
  pp = new ProductPage(page);
});

test("run db statement", async ({ page }) => {
  const data = await executeQuyery("Select * from employee where eid='12'");
  console.log(data);
});

test("Handle Windows", async ({ browser }) => {
  const context = await browser.newContext();
  const np = await context.newPage();
  await np.goto("https://testautomationpractice.blogspot.com/", {
    waitUntil: "domcontentloaded",
  });

  const [nwPage] = await Promise.all([
    context.waitForEvent("page"),
    np.locator("//*[normalize-space()='New Tab']").click(),
  ]);

  await nwPage.waitForLoadState("domcontentloaded");
  await nwPage.locator("//*[@title='search']").first().fill("Search");
  await nwPage.close();
  await np.bringToFront();
});

test("multi window", async ({ browser }) => {
  const context = await browser.newContext();
  const np = await context.newPage();
  await np.goto("https://testautomationpractice.blogspot.com/");
  const [pgs] = await Promise.all([
    context.waitForEvent("page"),
    np.locator("//*[normalize-space()='New Tab']").click(),
  ]);
  await pgs.waitForLoadState("networkidle");
  const pgtitle = await pgs.title();
  console.log(pgtitle);
  pgs.close();
});

test("handle alert", async function ({ page }) {
  await page.goto("https://testautomationpractice.blogspot.com/");
  page.on("dialog", async (dialog) => {
    console.log(dialog.message());
    await dialog.accept("This is alert message");
  });
  await page.locator("//*[@id='promptBtn']").click();
});

test("Get request", async ({ request }) => {
  const resp = await request.get(
    "https://automationexercise.com/api/productsList",
  );
  console.log(resp.status());
  const sc = resp.status();
  expect(sc).toBe(200);
  const allProds = await resp.json();
  const tp = allProds.products.length;
  for (let i = 0; i < tp; i++) {
    console.log(allProds.products[i].name);
  }
  console.log(allProds.products[0]);
});

test("get brand list", async ({ request }) => {
  const resp = await request.get(
    "https://automationexercise.com/api/brandsList",
  );
  console.log(resp.status());
  expect(resp.status()).toBe(200);
  const prods = await resp.json();
  console.log(prods);
});

test("create user", async ({ request }) => {
  const fl = fs.readFileSync("./testdata/postdata.json");
  const dt = JSON.parse(fl);
  dt.name = "Aditya";
  console.log(dt);
  const resp = await request.post(
    "https://automationexercise.com/api/createAccount",
    { header: { "content-type": "application/json" }, form: dt },
  );
  console.log(resp.status());
  const jsn = await resp.json();
  expect(jsn.responseCode).toBe(201);
});

test("delete user", async ({ request }) => {
  const getUser = await request.get(
    "https://automationexercise.com/api/getUserDetailByEmail",
    { params: { email: "hktechno2026@gmail.com" } },
  );
  const getresp = await getUser.json();
  console.log(getresp);

  const resp = await request.delete(
    "https://automationexercise.com/api/deleteAccount",
    { form: { email: "hk@hk.com", password: "Password@1" } },
  );
  console.log(resp.status());
  console.log(await resp.json());
  expect(resp.status()).toBe(200);
});

test("Search Product", async function ({ page }) {
  console.log(gvars.userName);
  await page.goto("http://automationexercise.com");
  await page.locator(lp.productLink).click();
  await expect(page.locator(pp.salesImg)).toBeVisible();
  await page.locator(pp.searchBox).fill(gvars.productName);
  await page.locator(pp.srchBtn).click();
  const prodCard = page.locator(pp.searchProdCard);
  const prodName = await prodCard
    .locator(pp.searchProduct)
    .first()
    .textContent();
  console.log(prodName);
  expect(prodName).toBe(gvars.productName);
});

test("Subscribe you", async function ({ page }) {
  await page.goto("http://automationexercise.com");
  await page.locator(lp.subscribe).scrollIntoViewIfNeeded();
  await page.locator(lp.subscribe).fill("hk@hk.com");
  await page.locator(lp.subsbutton).click();
  await expect(
    page.getByText("You have been successfully subscribed!"),
  ).toBeVisible();
});

test("add to cart", async function ({ page }) {
  await page.goto("http://automationexercise.com");
  await page.locator(lp.productLink).click();
  const addCart = page
    .locator("//*[@class='product-image-wrapper']")
    .filter({ hasText: "View Product" });
  await addCart.locator("text=Add to cart").nth(0).click();
  await page.pause();
  await page.locator("//button[normalize-space()='Continue Shopping']").click();
  await addCart.locator("text=Add to cart").nth(1).click();
  await page.locator("//button[normalize-space()='Continue Shopping']").click();
  await page.locator("//u[normalize-space()='View Cart']").click();
  const cartItems = await page.locator("//*[@class='cart_product']").count();
  expect(cartItems).toBe(2);
});
