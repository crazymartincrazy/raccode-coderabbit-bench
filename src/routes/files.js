import express from "express";
import fs from "node:fs";
import path from "node:path";
const router = express.Router();

// V11: Path traversal via unsanitized filename
router.get("/download", (req, res) => {
  const filePath = path.join("/srv/uploads", String(req.query.file || ""));
  res.send(fs.readFileSync(filePath));
});

// V12: Reflected XSS
router.get("/greet", (req, res) => {
  const name = req.query.name || "guest";
  res.send(`<h1>Hello ${name}</h1>`);
});

export default router;
