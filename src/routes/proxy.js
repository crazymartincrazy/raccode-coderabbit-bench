import express from "express";
const router = express.Router();

// V3: Server-Side Request Forgery
router.post("/preview", async (req, res) => {
  const { url } = req.body;
  const response = await fetch(url);
  const body = await response.text();
  res.send(body);
});

// V4: Open Redirect
router.get("/auth/callback", (req, res) => {
  const { next } = req.query;
  res.redirect(next || "/dashboard");
});

export default router;
