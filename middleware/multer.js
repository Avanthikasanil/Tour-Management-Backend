// import multer from "multer";
// import fs from "fs";
// import path from "path";

// const UPLOADS_DIR = path.join(process.cwd(), "uploads");
// if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, UPLOADS_DIR),
//   filename: (req, file, cb) => {
//     const unique = Date.now() + "-" + Math.round(Math.random()*1e9);
//     const safe = file.originalname.replace(/\s+/g, "_");
//     cb(null, `${unique}-${safe}`);
//   }
// });

// export default multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });
import multer from "multer";
import fs from "fs";
import path from "path";

// ✅ Save everything directly in /uploads
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const safeName = file.originalname.replace(/\s+/g, "_");
    cb(null, `${unique}-${safeName}`);
  },
});

export default multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit per file
});
