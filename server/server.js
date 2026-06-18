import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import "./db/db.js";

import authRoutes from "./routes/authRoutes.js";

import authMiddleware from "./middleware/authMiddleware.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);

console.log("API KEY:", process.env.CLOUDINARY_API_KEY);

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected Route Accessed",
    user: req.user,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running on ${PORT}`);
});
