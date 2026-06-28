import express from "express";
import multer from "multer";
import {
  addFood,
  listFood,
  removeFood,
  updateFood,
} from "../controllers/foodController.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";

const foodRouter = express.Router();

// store uploaded images on disk under uploads/ with a unique name
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${file.originalname}`;
    cb(null, unique);
  },
});
const upload = multer({ storage });

foodRouter.get("/list", listFood);
foodRouter.post("/add", authMiddleware, adminOnly, upload.single("image"), addFood);
foodRouter.post("/update", authMiddleware, adminOnly, upload.single("image"), updateFood);
foodRouter.post("/remove", authMiddleware, adminOnly, removeFood);

export default foodRouter;
