// server/scrapers/slamdunkScraper.js
const fs = require("fs");
const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");
puppeteer.use(StealthPlugin());

const scrape = async (url, brand, model, sizes, genders = []) => {
  console.log(`[SlamdunkScraper] Stealth mode enabled for: ${brand} ${model}`);

  const searchQuery =
    sizes && sizes.length > 0
      ? `${brand} ${model} ${sizes[0]}`
      : `${brand} ${model}`;
  const searchUrl = `https://www.slamdunk.gr/el/search?search_query=${encodeURIComponent(
    searchQuery
  )}`;
  console.log(`[SlamdunkScraper] Search URL: ${searchUrl}`);

  let browser;
  let page;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-infobars",
        "--window-position=0,0",
        "--ignore-certifcate-errors",
        "--ignore-certifcate-errors-spki-list",
        '--user-agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.0.4758.102 Safari/537.36"',
      ],
    });

    page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 768 });
    await page.goto(searchUrl, {
      waitUntil: "networkidle2",
      timeout: 30000,
    });

    // Handle potential cookie banner
    try {
      const cookieButtonSelector =
        "#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll";
      await page.waitForSelector(cookieButtonSelector, { timeout: 7000 });
      await page.click(cookieButtonSelector);
      console.log("[SlamdunkScraper] Accepted cookies.");
      await page.waitForNavigation({ waitUntil: "networkidle2" });
    } catch (e) {
      console.log(
        "[SlamdunkScraper] Cookie banner not found or could not be clicked."
      );
    }

    const gridSelector = ".product-item-container";
    try {
      await page.waitForSelector(gridSelector, { timeout: 15000 });
      console.log("[SlamdunkScraper] Product grid loaded.");
    } catch (e) {
      console.log(
        "[SlamdunkScraper] Failed to find product grid. Saving page HTML for debugging."
      );
      const content = await page.content();
      fs.writeFileSync("slamdunk-debug.html", content);
      return [];
    }

    const autoScroll = async (page) => {
      await page.evaluate(async () => {
        await new Promise((resolve, reject) => {
          let totalHeight = 0;
          const distance = 100;
          const timer = setInterval(() => {
            const scrollHeight = document.body.scrollHeight;
            window.scrollBy(0, distance);
            totalHeight += distance;
            if (totalHeight >= scrollHeight) {
              clearInterval(timer);
              resolve();
            }
          }, 100);
        });
      });
    };

    await autoScroll(page);

    const products = await page.evaluate((brand) => {
      const items = [];
      document.querySelectorAll(".product-item-container").forEach((card) => {
        const linkEl = card.querySelector("a.product-item-link");
        const nameEl = card.querySelector(".product-item-title");
        const priceEl = card.querySelector(".price-value");
        const salePriceEl = card.querySelector(".price-value.special-price");
        const imgEl = card.querySelector("img.product-item-img");

        const sizes = [];
        card
          .querySelectorAll(".product-item-sizes .size-item")
          .forEach((size) => {
            sizes.push(size.innerText.trim());
          });

        if (linkEl && nameEl && priceEl && imgEl) {
          items.push({
            id: `slamdunk-${linkEl.href}`,
            name: nameEl.innerText.trim(),
            brand: brand,
            price: salePriceEl
              ? salePriceEl.innerText.trim()
              : priceEl.innerText.trim(),
            buyUrl: linkEl.href,
            imageUrl: imgEl.dataset.src || imgEl.src,
            sizes: sizes,
            shop: "slamdunk.gr",
          });
        }
      });
      return items;
    }, brand);

    console.log(
      `[SlamdunkScraper] Found ${products.length} products on the page.`
    );

    return products;
  } catch (error) {
    console.error("[SlamdunkScraper] A critical error occurred:", error);
    if (page) {
      await page.screenshot({ path: "slamdunk-error.png", fullPage: true });
      console.log(
        "[SlamdunkScraper] Error screenshot saved to slamdunk-error.png"
      );
    }
    return [];
  } finally {
    if (browser) {
      await browser.close();
    }
  }
};

module.exports = { scrape };
