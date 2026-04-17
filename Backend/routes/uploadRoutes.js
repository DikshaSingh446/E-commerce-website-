import path from 'path';
import express from 'express';
import multer from 'multer';

const router = express.Router();

// 1. Storage Configuration
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/'); // Ensure karein 'uploads' folder root directory mein hai
  },
  filename(req, file, cb) {
    // Unique filename timestamp ke saath
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

// 2. File Type Validation (WhatsApp webp aur jpeg ke liye extra support)
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png|webp/; // 🚩 webp format add kiya WhatsApp ke liye
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Images only! (jpg, jpeg, png, webp)'));
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

// 3. POST Route: /api/upload
router.post('/', (req, res) => {
  upload.single('image')(req, res, function (err) {
    if (err) {
      return res.status(400).send({ message: err.message });
    }

    if (!req.file) {
      return res.status(400).send({ message: 'No file uploaded' });
    }

    // 🚩 CRITICAL FIX: Windows ke backslashes (\) ko forward slashes (/) mein badalna
    // Taki browser image ko sahi se load kar sake
    const imagePath = req.file.path.replace(/\\/g, "/");

    res.status(200).send({
      message: 'Image Uploaded Successfully',
      image: `/${imagePath}`, 
    });
  });
});

export default router;