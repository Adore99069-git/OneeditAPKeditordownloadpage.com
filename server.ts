import express from "express";
import path from "path";
import fs from "fs";
import multer from "multer";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

// Setup uploads directory
const UPLOADS_DIR = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Serve uploaded files
app.use('/downloads', express.static(UPLOADS_DIR));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOADS_DIR)
  },
  filename: function (req, file, cb) {
    // Force the filename to be one-edit.apk for simplicity
    cb(null, 'one-edit.apk')
  }
})
const upload = multer({ storage: storage })

// API to upload APK
app.post("/api/upload", upload.single('apk'), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded' });
    return;
  }
  res.json({ success: true, message: 'APK uploaded successfully', path: '/downloads/one-edit.apk' });
});

// API to get current APK info
app.get("/api/apk-info", (req, res) => {
  const apkPath = path.join(UPLOADS_DIR, 'one-edit.apk');
  if (fs.existsSync(apkPath)) {
    const stats = fs.statSync(apkPath);
    res.json({ exists: true, size: stats.size, modified: stats.mtime });
  } else {
    res.json({ exists: false });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
