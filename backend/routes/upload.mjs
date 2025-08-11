import express from "express";
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.mjs";

const router = express.Router();

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "mern-upload",
    allowed_formats: ["jpg", "png", "jpeg", "gif"],
  },
});

const parser = multer({ storage: storage });

router.post("/upload", parser.single("file"), (req, res) => {
  try {
    // File sudah otomatis diupload ke Cloudinary oleh multer-storage-cloudinary
    return res.json({ url: req.file.path });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Upload failed" });
  }
});

export default router;
