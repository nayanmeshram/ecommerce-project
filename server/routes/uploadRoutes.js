import express from "express";
import multer from "multer";

import cloudinary
from "../config/cloudinary.js";

const router =
  express.Router();

const upload =
  multer({
    dest: "uploads/",
  });

router.post(
  "/",
  upload.single("image"),

  async (
    req,
    res
  ) => {

    try {
  console.log("req.file =", req.file);

  const result = await cloudinary.uploader.upload(
    req.file.path
  );

  res.json({
    imageUrl: result.secure_url,
  });

} catch (error) {
  console.log("ERROR:", error);

  res.status(500).json({
    message: error.message,
  });
}
  }
);

export default router;