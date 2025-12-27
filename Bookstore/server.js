import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import bookRoutes from "./Routes/bookRoutes.js";
import logger from "./Middleware/logger.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(logger); 

connectDB(); 

app.use("/api/books", bookRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
