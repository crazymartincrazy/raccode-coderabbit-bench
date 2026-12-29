import express from "express";
import jwt from "jsonwebtoken";
const router = express.Router();

// V6: Hardcoded signing secret in source code
const JWT_SECRET = "prod-jwt-signing-secret-do-not-share-987654";

// V5: Using jwt.decode() without signature verification for authorization
router.get("/me", (req, res) => {
  const token = req.headers.authorization?.replace("Bearer ", "");
  const payload = jwt.decode(token);
  if (!payload) return res.status(401).json({ error: "unauthorized" });
  res.json({ userId: payload.sub, role: payload.role });
});

router.post("/login", async (req, res) => {
  const { email } = req.body;
  const token = jwt.sign({ sub: email, role: "user" }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
});

export default router;
