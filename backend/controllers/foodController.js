import foodModel from "../models/foodModel.js";
import fs from "fs";

// GET /api/food/list
export const listFood = async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching food list" });
  }
};

// POST /api/food/add  (admin) — expects multipart/form-data with `image`
export const addFood = async (req, res) => {
  try {
    if (!req.file) {
      return res.json({ success: false, message: "Image is required" });
    }
    const food = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      price: Number(req.body.price),
      category: req.body.category,
      image: req.file.filename,
    });
    res.json({ success: true, message: "Food added", data: food });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error adding food" });
  }
};

// POST /api/food/update  (admin) — body fields + optional new `image`
export const updateFood = async (req, res) => {
  try {
    const { id, name, description, price, category } = req.body;
    const food = await foodModel.findById(id);
    if (!food) {
      return res.json({ success: false, message: "Food not found" });
    }

    const update = {
      name: name ?? food.name,
      description: description ?? food.description,
      price: price !== undefined ? Number(price) : food.price,
      category: category ?? food.category,
    };

    if (req.file) {
      // swap in the new image and clean up the old one
      fs.unlink(`uploads/${food.image}`, () => {});
      update.image = req.file.filename;
    }

    const updated = await foodModel.findByIdAndUpdate(id, update, { new: true });
    res.json({ success: true, message: "Food updated", data: updated });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error updating food" });
  }
};

// POST /api/food/remove  (admin) — body: { id }
export const removeFood = async (req, res) => {
  try {
    const food = await foodModel.findById(req.body.id);
    if (!food) {
      return res.json({ success: false, message: "Food not found" });
    }
    // best-effort cleanup of the uploaded image
    fs.unlink(`uploads/${food.image}`, () => {});
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Food removed" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error removing food" });
  }
};
