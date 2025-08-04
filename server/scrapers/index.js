// server/scrapers/index.js
const exampleScraper = require("./exampleScraper");
const nikeScraper = require("./nikeScraper");
const slamdunkScraper = require("./slamdunkScraper"); // Import the new scraper

const scrapers = {
  "example.com": exampleScraper,
  "nike.com": nikeScraper,
  "slamdunk.gr": slamdunkScraper, // Add slamdunk.gr to the list
  // 'skroutz.gr': skroutzScraper,
  // 'bestprice.gr': bestPriceScraper,
};

// This function chooses the right scraper based on the URL.
const scrape = async (url, brand, model, sizes, genders) => {
  const urlObject = new URL(url);
  // Normalize the domain to handle cases like 'www.slamdunk.gr'
  const domain = urlObject.hostname.replace(/^www\./, "");

  const scraper = scrapers[domain];

  if (scraper) {
    console.log(`Using scraper for ${domain}`);
    return scraper.scrape(url, brand, model, sizes, genders);
  } else {
    console.log(`No scraper found for domain: ${domain}. Skipping.`);
    return [];
  }
};

module.exports = { scrape };
