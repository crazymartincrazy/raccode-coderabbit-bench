import express from "express";
const router = express.Router();

// V1: SQL injection via string interpolation
router.get("/orders/search", async (req, res) => {
  const { status } = req.query;
  const result = await req.db.query(`SELECT * FROM orders WHERE status = '${status}'`);
  res.json(result.rows);
});

// V2: Code injection via eval on user input
router.post("/orders/discount", (req, res) => {
  const { formula } = req.body;
  const discount = eval(formula);
  res.json({ discount });
});

export default router;
