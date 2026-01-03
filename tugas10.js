const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('SauceDemo Tests', function () {
  let driver;

  // Pakai BeforeEach
  before(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get('https://www.saucedemo.com/');
  });

  
  beforeEach(async function () {
    
    await driver.navigate().refresh();
  });

  it('Cek text logo aplikasi', async function () {
    let textAppLogo = await driver.findElement(By.className('app_logo'));
    let logoText = await textAppLogo.getText();

    assert.strictEqual(logoText, 'Swag Labs');
  });

  it('Berhasil mengurutkan produk dari A ke Z', async function () {
    let sortDropdown = await driver.wait(
      until.elementLocated(By.className('product_sort_container')),
      10000
    );

    await driver.wait(
      until.elementIsVisible(sortDropdown),
      5000,
      'Dropdown sort harus tampil'
    );

    await sortDropdown.sendKeys('Name (A to Z)');

    let productElements = await driver.findElements(
      By.className('inventory_item_name')
    );

    let productNames = [];
    for (let product of productElements) {
      productNames.push(await product.getText());
    }

    let sortedNames = [...productNames].sort();

    assert.deepStrictEqual(productNames, sortedNames);
  });

  after(async function () {
    await driver.quit();
  });
});
