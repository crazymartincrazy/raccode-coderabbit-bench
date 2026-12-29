import express from "express";
const router = express.Router();

// V9: Mass assignment allows setting role / isAdmin / credits
router.patch("/profile", async (req, res) => {
  const updates = { ...req.body };
  await req.users.updateById(req.user.id, updates);
  res.json({ updated: true });
});

// V10: IDOR — fetches any invoice by ID without checking req.user.id ownership
router.get("/invoices/:id", async (req, res) => {
  const invoice = await req.invoices.findById(req.params.id);
  if (!invoice) return res.status(404).end();
  res.json(invoice);
});

export default router;
