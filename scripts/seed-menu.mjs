// Loads src/data/menu-seed.json into MongoDB directly.
// Usage: npm run seed
// Requires DB_URL to be set in .env (see .env.example).

import "dotenv/config";
import mongoose from "mongoose";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    foodType: { type: String, required: true, enum: ["Veg", "Non-Veg"] },
    price: { type: Object, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

async function seed() {
  const dbUrl = process.env.DB_URL;
  if (!dbUrl) {
    console.error("DB_URL is not set. Add it to your .env file first.");
    process.exit(1);
  }

  const menuData = JSON.parse(
    readFileSync(join(__dirname, "../src/data/menu-seed.json"), "utf-8")
  );

  await mongoose.connect(dbUrl);
  const MenuItem = mongoose.model("MenuItem", menuItemSchema);

  await MenuItem.deleteMany({});
  const inserted = await MenuItem.insertMany(menuData);

  console.log(`Seeded ${inserted.length} menu items.`);
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});
