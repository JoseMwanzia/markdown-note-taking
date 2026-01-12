import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, "uploads");
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    cb(null, `${name}-${Date.now()}${ext}`);
  }
});

export const uploadMarkdown = multer({
  storage,
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === "text/markdown") {
      cb(null, true);
    } else {
      cb(new Error("Only markdown files are allowed"));
    }
  }
});
