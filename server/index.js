const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");
const { scrape } = require("./scrapers"); // Εισάγουμε τον scraper controller

const app = express();
const PORT = process.env.PORT || 5000;
const TRACKED_ITEMS_PATH = path.join(__dirname, "tracked-items.json");

app.use(cors());
app.use(express.json());

app.post("/api/search", async (req, res) => {
  // Διορθώθηκε: Τώρα λαμβάνουμε και την παράμετρο 'genders'
  const { brand, model, sizes, urls, genders } = req.body;

  if (!urls || !Array.isArray(urls) || urls.length === 0) {
    return res.status(400).json({ message: "No URLs provided for scraping." });
  }

  // Διορθώθηκε: Προστέθηκε το 'genders' στο log για καλύτερο debugging
  console.log("Received search request:");
  console.log({ brand, model, sizes, urls, genders });

  try {
    // Χρησιμοποιούμε Promise.all για να τρέξουν όλοι οι scrapers παράλληλα
    const resultsPromises = urls.map((url) =>
      // Διορθώθηκε: Προωθούμε ΟΛΕΣ τις παραμέτρους στον scraper
      scrape(url, brand, model, sizes, genders)
    );
    const resultsBySite = await Promise.all(resultsPromises);

    // Ενώνουμε τα αποτελέσματα από όλα τα sites σε έναν ενιαίο πίνακα
    const allResults = resultsBySite.flat();

    res.json(allResults);
  } catch (error) {
    console.error("Scraping error:", error);
    res.status(500).json({ message: "An error occurred during scraping." });
  }
});

app.post("/api/track/add", async (req, res) => {
  const { product } = req.body;

  if (!product || !product.id) {
    return res.status(400).json({ message: "Invalid product data provided." });
  }

  try {
    let trackedItems = [];
    try {
      const data = await fs.readFile(TRACKED_ITEMS_PATH, "utf8");
      trackedItems = JSON.parse(data);
    } catch (readError) {
      if (readError.code !== "ENOENT") {
        throw readError;
      }
    }

    const existingItem = trackedItems.find((item) => item.id === product.id);
    if (!existingItem) {
      trackedItems.push(product);
      await fs.writeFile(
        TRACKED_ITEMS_PATH,
        JSON.stringify(trackedItems, null, 2)
      );
      res.status(201).json({ message: "Product added to tracking." });
    } else {
      res.status(200).json({ message: "Product is already being tracked." });
    }
  } catch (error) {
    console.error("Error updating tracked items:", error);
    res.status(500).json({ message: "Failed to update tracked items." });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
