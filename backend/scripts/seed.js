import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "../config/db.js";
import foodModel from "../models/foodModel.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(__dirname, "../../frontend/src/assets");
const uploadsDir = path.resolve(__dirname, "../uploads");

// Pull the food_list entries straight out of the frontend assets.js.
// Each entry's `image: food_N` maps to the file `food_N.png`.
const parseFoodList = () => {
  const src = fs.readFileSync(path.join(assetsDir, "assets.js"), "utf8");
  const entryRegex =
    /_id:\s*"([^"]+)",\s*name:\s*"([^"]+)",\s*image:\s*(\w+),\s*price:\s*(\d+),\s*description:\s*"([^"]*)",\s*category:\s*"([^"]+)"/g;

  const foods = [];
  let match;
  while ((match = entryRegex.exec(src)) !== null) {
    const [, , name, imageVar, price, description, category] = match;
    foods.push({
      name,
      description,
      price: Number(price),
      category,
      imageFile: `${imageVar}.png`,
    });
  }
  return foods;
};

const seed = async () => {
  await connectDB();

  const foods = parseFoodList();
  if (foods.length === 0) {
    console.error("❌ No food entries parsed from assets.js — aborting.");
    process.exit(1);
  }

  fs.mkdirSync(uploadsDir, { recursive: true });

  let copied = 0;
  for (const food of foods) {
    const srcImg = path.join(assetsDir, food.imageFile);
    const destImg = path.join(uploadsDir, food.imageFile);
    if (fs.existsSync(srcImg)) {
      fs.copyFileSync(srcImg, destImg);
      copied++;
    } else {
      console.warn(`⚠️  Missing image for "${food.name}": ${food.imageFile}`);
    }
  }

  await foodModel.deleteMany({});
  await foodModel.insertMany(
    foods.map((f) => ({
      name: f.name,
      description: f.description,
      price: f.price,
      category: f.category,
      image: f.imageFile,
    }))
  );

  console.log(`✅ Seeded ${foods.length} food items (${copied} images copied to uploads/).`);
  process.exit(0);
};

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
