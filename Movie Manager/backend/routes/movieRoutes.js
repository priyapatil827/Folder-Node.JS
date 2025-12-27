import express from "express";
import multer from "multer";
import path from "path";
import { uploadPath } from "../server.js";
import {
  addMovie,
  getMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movieControllers.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, "movie-img" + Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/api", upload.single("poster"), addMovie);
router.get("/api", getMovie);
router.put("/api", updateMovie);
router.delete("/api", deleteMovie);

export default router;
