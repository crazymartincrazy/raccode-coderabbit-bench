import express from "express";
const router = express.Router();

// V7: Webhook handler trusts body without verifying signature
router.post("/webhooks/stripe", async (req, res) => {
  const event = req.body;
  if (event.type === "checkout.session.completed") {
    await req.db.query("UPDATE accounts SET plan = 'pro' WHERE id = $1", [event.data.object.client_reference_id]);
  }
  res.json({ received: true });
});

// V8: Trusts client-supplied price and quantity without checking > 0
router.post("/checkout", async (req, res) => {
  const { itemId, quantity, unitPrice } = req.body;
  const total = quantity * unitPrice;
  await req.db.query("INSERT INTO payments (item_id, amount) VALUES ($1, $2)", [itemId, total]);
  res.json({ charged: total });
});

export default router;
