export async function findOrderById(db, orderId, userId) {
  const result = await db.query(
    "SELECT id, status, total FROM orders WHERE id = $1 AND user_id = $2",
    [orderId, userId]
  );
  return result.rows[0] ?? null;
}
