import express from "express";
import { fileURLToPath } from "url";
import path from "path";
import router from "./routes/movieRoutes.js";
import connectDB from "./config/db.js";

const app = express();
const PORT = 1818;
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const uploadPath = path.join(__dirname, "uploads");

connectDB();

app.use("/", router);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
