// server/scrapers/nikeScraper.js
const puppeteer = require("puppeteer");

const scrape = async (url, brand, model, sizes, genders = []) => {
  console.log(
    `[NikeScraper] Starting simplified scrape for: ${brand} ${model}`
  );

  const genderFilters = (genders) => {
    if (!genders || genders.length === 0) return "";
    return genders
      .map((g) => {
        if (g.toLowerCase() === "men") return "पुरुष";
        if (g.toLowerCase() === "women") return "महिला";
        if (g.toLowerCase() === "kids") return "बच्चे";
        return null;
      })
      .filter(Boolean)
      .join(",");
  };

  const createSearchUrl = (query, genders) => {
    let url = `https://www.nike.com/gr/en/w?q=${encodeURIComponent(query)}`;
    const genderParams = genderFilters(genders);
    if (genderParams) {
      url += `&f=gender:${genderParams}`;
    }
    return url;
  };

  const searchUrl = createSearchUrl(`${brand} ${model}`, genders);
  console.log(`[NikeScraper] Constructed URL: ${searchUrl}`);

  let browser;
  let page;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    await page.goto(searchUrl, { waitUntil: "networkidle2" });

    try {
      await page.click(
        '[data-testid="explicit-consent-prompt-accept-button"]',
        {
          timeout: 5000,
        }
      );
      console.log("[NikeScraper] Handled cookie consent.");
      await page.waitForNavigation({ waitUntil: "networkidle2" });
    } catch (e) {
      console.log("[NikeScraper] Cookie consent banner not an issue.");
    }
    await page.waitForSelector(".product-card", { timeout: 20000 });
    console.log("[NikeScraper] Product grid loaded.");

    const products = await page.evaluate(
      (brand, model, requiredSizes) => {
        const items = [];
        document.querySelectorAll(".product-card").forEach((card) => {
          const name = card.querySelector(".product-card__title")?.innerText;
          const price = card.querySelector(
            'div[data-testid="product-price"]'
          )?.innerText;
          const imageUrl = card.querySelector(
            "img.product-card__hero-image"
          )?.src;
          const buyUrl = card.querySelector(
            "a.product-card__link-overlay"
          )?.href;

          if (name && price && imageUrl && buyUrl) {
            const product = {
              id: `nike-${buyUrl}`,
              name,
              brand,
              price,
              imageUrl,
              buyUrl,
              shop: "nike.com",
              sizes: [], // Placeholder
            };

            const nameMatches =
              name.toLowerCase().includes(brand.toLowerCase()) &&
              name.toLowerCase().includes(model.toLowerCase());

            if (nameMatches) {
              items.push(product);
            }
          }
        });
        return items;
      },
      brand,
      model,
      sizes
    );

    console.log(
      `[NikeScraper] Found ${products.length} products matching brand and model.`
    );
    return products;
  } catch (error) {
    console.error("[NikeScraper] A critical error occurred:", error);
    if (page) {
      await page.screenshot({ path: "nike-debug.png", fullPage: true });
      console.log("[NikeScraper] Screenshot saved to nike-debug.png");
    }
    return [];
  } finally {
    if (browser) {
      await browser.close();
      console.log("[NikeScraper] Browser closed.");
    }
  }
};

module.exports = { scrape };
