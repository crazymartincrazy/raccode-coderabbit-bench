import jwt from "jsonwebtoken";

export function verifyAccessToken(token) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET not configured");
  return jwt.verify(token, secret, { algorithms: ["HS256"] });
}
